// src/lib/google-ads/queries.server.ts
// Consultas GAQL (solo lectura) + agregación de KPIs.
//
// Diseño de caché (ver cache.server.ts):
//   - Los datos crudos se piden SIEMPRE segmentados por campaña × día y se cachean por
//     clave = cuenta + periodo + filtros de campaña (10 min). La agrupación (total, campaña,
//     día) y los KPIs se calculan sobre ese mismo conjunto en memoria, de modo que las
//     tarjetas, la tabla y la tendencia del mismo periodo cuestan UNA sola consulta a Google.
//   - Los leads se piden en una consulta SEPARADA (segmentada por acción de conversión),
//     solo si algún KPI de leads está seleccionado, con su propia clave de caché.
import "server-only";
import { cached, CACHE_TTL_MS } from "./cache.server";
import { GoogleAdsError, getGoogleAdsConfig, searchStream, type GoogleAdsRow } from "./client.server";
import {
  KPI_BY_ID,
  LEAD_CONVERSION_CATEGORIES,
  METODO_CUOTA_IMPRESIONES,
  computeKpis,
  variationPct,
} from "./kpi-catalog";
import { eachDay, includesAttributionLag, previousPeriod, todayInTimeZone, validatePeriod } from "./dates";
import type {
  BaseTotals,
  CampaignSummary,
  CampaignsResponse,
  GroupBy,
  KpiId,
  KpiResponse,
  KpiRow,
  KpiValues,
  Periodo,
} from "./types";

const ACCOUNT_TTL_MS = 60 * 60 * 1000;

// ───────────── Helpers de parseo ─────────────

/**
 * Métrica sumable dentro de una fila devuelta por la API. En JSON (proto3) un valor 0
 * puede omitirse; si la FILA existe, la ausencia equivale a 0 reportado por Google.
 */
function num(v: unknown): number {
  if (v === undefined || v === null || v === "") return 0;
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : 0;
}

/** Métrica opcional (cuota de impresiones): ausente => null (no aplica / sin dato). */
function optNum(v: unknown): number | null {
  if (v === undefined || v === null || v === "") return null;
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : null;
}

function quote(s: string): string {
  // Fechas y IDs ya validados; aun así se escapan comillas por defensa.
  return `'${s.replace(/'/g, "")}'`;
}

function campaignFilter(ids: string[]): string {
  return ids.length ? ` AND campaign.id IN (${ids.map((id) => id.replace(/\D/g, "")).join(", ")})` : "";
}

// ───────────── Cuenta ─────────────

interface AccountInfo {
  customerId: string;
  currencyCode: string;
  timeZone: string;
  name: string | null;
}

export async function getAccountInfo(forceRefresh = false) {
  const cfg = getGoogleAdsConfig();
  return cached<AccountInfo>(
    `account|${cfg.customerId}`,
    async () => {
      const rows = await searchStream(
        "SELECT customer.id, customer.currency_code, customer.time_zone, customer.descriptive_name FROM customer LIMIT 1"
      );
      const c = rows[0]?.customer;
      if (!c) {
        throw new GoogleAdsError("SIN_PERMISOS", "No se pudo leer la cuenta de Google Ads configurada.", 502);
      }
      return {
        customerId: String(c.id ?? cfg.customerId),
        currencyCode: String(c.currencyCode ?? ""),
        timeZone: String(c.timeZone ?? ""),
        name: c.descriptiveName ? String(c.descriptiveName) : null,
      };
    },
    { forceRefresh, ttlMs: ACCOUNT_TTL_MS }
  );
}

function assertMxn(account: AccountInfo) {
  if (account.currencyCode !== "MXN") {
    throw new GoogleAdsError(
      "MONEDA",
      `La cuenta de Google Ads está configurada en ${account.currencyCode || "una moneda desconocida"}. ` +
        "Esta sección solo admite cuentas en MXN y no realiza conversiones de moneda.",
      422
    );
  }
}

// ───────────── Campañas ─────────────

export async function listCampaigns(forceRefresh = false): Promise<CampaignsResponse> {
  const cfg = getGoogleAdsConfig();
  const acc = await getAccountInfo();
  assertMxn(acc.value);
  const res = await cached<CampaignSummary[]>(
    `campaigns|${cfg.customerId}`,
    async () => {
      const rows = await searchStream(
        "SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type " +
          "FROM campaign WHERE campaign.status != 'REMOVED' ORDER BY campaign.name"
      );
      return rows.map((r) => ({
        id: String(r.campaign?.id ?? ""),
        nombre: String(r.campaign?.name ?? "(sin nombre)"),
        estado: String(r.campaign?.status ?? "UNKNOWN"),
        canal: r.campaign?.advertisingChannelType ? String(r.campaign.advertisingChannelType) : null,
      }));
    },
    { forceRefresh, ttlMs: CACHE_TTL_MS }
  );
  return { campanas: res.value, consultadoEn: new Date(res.fetchedAt).toISOString(), desdeCache: res.fromCache };
}

// ───────────── Datos crudos ─────────────

interface MetricRow {
  campaignId: string;
  campaignName: string;
  campaignStatus: string;
  date: string;
  costMicros: number;
  impressions: number;
  clicks: number;
  interactions: number;
  conversions: number;
  conversionsValue: number;
  phoneCalls: number;
  is: number | null;
  isBudgetLost: number | null;
  isRankLost: number | null;
}

interface LeadRow {
  campaignId: string;
  date: string;
  leads: number;
}

interface LeadActionsInfo {
  configured: boolean;
  matchedIds: string[];
  missingEnvIds: string[];
}

async function fetchMetricRows(p: Periodo, campaignIds: string[], forceRefresh: boolean) {
  const cfg = getGoogleAdsConfig();
  return cached<MetricRow[]>(
    `metrics|${cfg.customerId}|${p.inicio}|${p.fin}|${campaignIds.join(",")}`,
    async () => {
      // Sin filtro de estado: el gasto histórico de campañas pausadas/eliminadas cuenta en el total.
      const rows = await searchStream(
        "SELECT campaign.id, campaign.name, campaign.status, segments.date, " +
          "metrics.cost_micros, metrics.impressions, metrics.clicks, metrics.interactions, " +
          "metrics.conversions, metrics.conversions_value, metrics.phone_calls, " +
          "metrics.search_impression_share, metrics.search_budget_lost_impression_share, " +
          "metrics.search_rank_lost_impression_share " +
          `FROM campaign WHERE segments.date BETWEEN ${quote(p.inicio)} AND ${quote(p.fin)}` +
          campaignFilter(campaignIds)
      );
      return rows.map(
        (r: GoogleAdsRow): MetricRow => ({
          campaignId: String(r.campaign?.id ?? ""),
          campaignName: String(r.campaign?.name ?? "(sin nombre)"),
          campaignStatus: String(r.campaign?.status ?? "UNKNOWN"),
          date: String(r.segments?.date ?? ""),
          costMicros: num(r.metrics?.costMicros),
          impressions: num(r.metrics?.impressions),
          clicks: num(r.metrics?.clicks),
          interactions: num(r.metrics?.interactions),
          conversions: num(r.metrics?.conversions),
          conversionsValue: num(r.metrics?.conversionsValue),
          phoneCalls: num(r.metrics?.phoneCalls),
          is: optNum(r.metrics?.searchImpressionShare),
          isBudgetLost: optNum(r.metrics?.searchBudgetLostImpressionShare),
          isRankLost: optNum(r.metrics?.searchRankLostImpressionShare),
        })
      );
    },
    { forceRefresh }
  );
}

async function fetchLeadActions(forceRefresh: boolean) {
  const cfg = getGoogleAdsConfig();
  return cached<LeadActionsInfo>(
    `leadActions|${cfg.customerId}|${cfg.leadActionIds.join(",")}|${LEAD_CONVERSION_CATEGORIES.join(",")}`,
    async () => {
      const rows = await searchStream(
        "SELECT conversion_action.id, conversion_action.category, conversion_action.status FROM conversion_action"
      );
      const envIds = new Set(cfg.leadActionIds);
      const foundIds = new Set<string>();
      const matched: string[] = [];
      for (const r of rows) {
        const id = String(r.conversionAction?.id ?? "");
        const category = String(r.conversionAction?.category ?? "");
        foundIds.add(id);
        if (envIds.has(id) || LEAD_CONVERSION_CATEGORIES.includes(category)) matched.push(id);
      }
      return {
        configured: matched.length > 0,
        matchedIds: matched,
        missingEnvIds: cfg.leadActionIds.filter((id) => !foundIds.has(id)),
      };
    },
    { forceRefresh, ttlMs: ACCOUNT_TTL_MS }
  );
}

async function fetchLeadRows(p: Periodo, campaignIds: string[], forceRefresh: boolean) {
  const cfg = getGoogleAdsConfig();
  return cached<LeadRow[]>(
    `leads|${cfg.customerId}|${p.inicio}|${p.fin}|${campaignIds.join(",")}|${cfg.leadActionIds.join(",")}`,
    async () => {
      // Consulta SEPARADA de la de costo: los segmentos de acción de conversión solo son
      // compatibles con métricas de conversión. GAQL no admite OR, así que se filtra en código.
      const rows = await searchStream(
        "SELECT campaign.id, segments.date, segments.conversion_action, segments.conversion_action_category, " +
          "metrics.conversions " +
          `FROM campaign WHERE segments.date BETWEEN ${quote(p.inicio)} AND ${quote(p.fin)} ` +
          "AND metrics.conversions > 0" +
          campaignFilter(campaignIds)
      );
      const envIds = new Set(cfg.leadActionIds);
      const out: LeadRow[] = [];
      for (const r of rows) {
        const resource = String(r.segments?.conversionAction ?? "");
        const actionId = resource.split("/").pop() ?? "";
        const category = String(r.segments?.conversionActionCategory ?? "");
        if (!envIds.has(actionId) && !LEAD_CONVERSION_CATEGORIES.includes(category)) continue;
        out.push({
          campaignId: String(r.campaign?.id ?? ""),
          date: String(r.segments?.date ?? ""),
          leads: num(r.metrics?.conversions),
        });
      }
      return out;
    },
    { forceRefresh }
  );
}

// ───────────── Agregación ─────────────

function emptyTotals(): BaseTotals {
  return {
    costMicros: null,
    impressions: null,
    clicks: null,
    interactions: null,
    conversions: null,
    conversionsValue: null,
    phoneCalls: null,
    leads: null,
    isImpressions: 0,
    isEligible: 0,
    isBudgetLostWeighted: 0,
    isBudgetLostEligible: 0,
    isRankLostWeighted: 0,
    isRankLostEligible: 0,
  };
}

const add = (a: number | null, b: number) => (a ?? 0) + b;

function addMetricRow(t: BaseTotals, r: MetricRow, leadsAvailable: boolean) {
  t.costMicros = add(t.costMicros, r.costMicros);
  t.impressions = add(t.impressions, r.impressions);
  t.clicks = add(t.clicks, r.clicks);
  t.interactions = add(t.interactions, r.interactions);
  t.conversions = add(t.conversions, r.conversions);
  t.conversionsValue = add(t.conversionsValue, r.conversionsValue);
  t.phoneCalls = add(t.phoneCalls, r.phoneCalls);
  // Con acciones de lead configuradas, un grupo con actividad y sin filas de lead tiene 0 leads reales.
  if (leadsAvailable && t.leads === null) t.leads = 0;

  // Cuota de impresiones ponderada por impresiones elegibles (ver METODO_CUOTA_IMPRESIONES).
  if (r.is !== null && r.is > 0 && r.impressions > 0) {
    const eligible = r.impressions / r.is;
    t.isImpressions += r.impressions;
    t.isEligible += eligible;
    if (r.isBudgetLost !== null) {
      t.isBudgetLostWeighted += eligible * r.isBudgetLost;
      t.isBudgetLostEligible += eligible;
    }
    if (r.isRankLost !== null) {
      t.isRankLostWeighted += eligible * r.isRankLost;
      t.isRankLostEligible += eligible;
    }
  }
}

function addLeadRow(t: BaseTotals, r: LeadRow) {
  t.leads = add(t.leads, r.leads);
}

interface Dataset {
  metrics: MetricRow[];
  leads: LeadRow[] | null; // null = no solicitados o no configurados
}

function totalsFor(ds: Dataset, filter: (campaignId: string, date: string) => boolean): BaseTotals {
  const t = emptyTotals();
  const leadsAvailable = ds.leads !== null;
  for (const r of ds.metrics) if (filter(r.campaignId, r.date)) addMetricRow(t, r, leadsAvailable);
  if (ds.leads) for (const r of ds.leads) if (filter(r.campaignId, r.date)) addLeadRow(t, r);
  return t;
}

function variations(cur: KpiValues, prev: KpiValues, kpis: KpiId[]): KpiValues {
  const out: KpiValues = {};
  for (const id of kpis) out[id] = variationPct(cur[id], prev[id]);
  return out;
}

// ───────────── Entrada principal ─────────────

export interface KpiQuery {
  start: string;
  end: string;
  kpis: KpiId[];
  groupBy: GroupBy;
  compare: boolean;
  refresh: boolean;
  campaignIds: string[];
}

export async function getKpis(q: KpiQuery): Promise<KpiResponse> {
  // 1) Validación de formato/orden/rango antes de tocar la API.
  const pre = validatePeriod(q.start, q.end, "9999-12-31");
  if (!pre.ok) throw new GoogleAdsError("PARAMETROS", pre.error, 400);

  // 2) Cuenta: moneda + zona horaria.
  const account = await getAccountInfo(q.refresh);
  assertMxn(account.value);
  const timeZone = account.value.timeZone || "America/Mexico_City";
  const today = todayInTimeZone(timeZone);

  // 3) Validación de fechas futuras con el "hoy" de la cuenta.
  const v = validatePeriod(q.start, q.end, today);
  if (!v.ok) throw new GoogleAdsError("PARAMETROS", v.error, 400);
  const periodo = v.periodo;
  const periodoAnterior = q.compare ? previousPeriod(periodo) : null;

  const avisos: string[] = [];
  const needsLeads = q.kpis.some((id) => KPI_BY_ID[id].requiresLeads);

  let leadsConfigured = false;
  let leadActionsFetchedAt = Number.POSITIVE_INFINITY;
  let leadActionsFromCache = true;
  if (needsLeads) {
    const la = await fetchLeadActions(q.refresh);
    leadsConfigured = la.value.configured;
    leadActionsFetchedAt = la.fetchedAt;
    leadActionsFromCache = la.fromCache;
    if (!leadsConfigured) {
      avisos.push(
        `No hay acciones de conversión de lead configuradas (categorías ${LEAD_CONVERSION_CATEGORIES.join(", ")} ` +
          "o GOOGLE_ADS_LEAD_ACTION_IDS). Leads, CPL y Tasa de lead se muestran como «Sin dato»."
      );
    }
    if (la.value.missingEnvIds.length) {
      avisos.push(
        `Estos IDs de GOOGLE_ADS_LEAD_ACTION_IDS no existen en la cuenta: ${la.value.missingEnvIds.join(", ")}.`
      );
    }
  }

  async function loadDataset(p: Periodo) {
    const [m, l] = await Promise.all([
      fetchMetricRows(p, q.campaignIds, q.refresh),
      needsLeads && leadsConfigured ? fetchLeadRows(p, q.campaignIds, q.refresh) : Promise.resolve(null),
    ]);
    return {
      ds: { metrics: m.value, leads: l ? l.value : null } as Dataset,
      fetchedAt: Math.min(m.fetchedAt, l ? l.fetchedAt : Number.POSITIVE_INFINITY),
      fromCache: m.fromCache && (l ? l.fromCache : true),
      throttled: m.refreshThrottled || Boolean(l?.refreshThrottled),
      retryAfter: Math.max(m.retryAfterSec, l?.retryAfterSec ?? 0),
    };
  }

  const [cur, prev] = await Promise.all([
    loadDataset(periodo),
    periodoAnterior ? loadDataset(periodoAnterior) : Promise.resolve(null),
  ]);

  if (cur.throttled || prev?.throttled) {
    const secs = Math.max(cur.retryAfter, prev?.retryAfter ?? 0);
    avisos.push(
      `Los datos se actualizaron hace menos de un minuto; se muestran los de caché. Podrás forzar otra actualización en ${secs} s.`
    );
  }

  const all = () => true;
  const totalesBase = totalsFor(cur.ds, all);
  const totales = computeKpis(totalesBase, q.kpis);
  const totalesAnterior = prev ? computeKpis(totalsFor(prev.ds, all), q.kpis) : null;
  const variacion = totalesAnterior ? variations(totales, totalesAnterior, q.kpis) : null;

  let filas: KpiRow[] | null = null;
  if (q.groupBy === "campaign") {
    const meta = new Map<string, { name: string; status: string; cost: number }>();
    for (const r of cur.ds.metrics) {
      const m = meta.get(r.campaignId) ?? { name: r.campaignName, status: r.campaignStatus, cost: 0 };
      m.cost += r.costMicros;
      meta.set(r.campaignId, m);
    }
    filas = [...meta.entries()]
      .sort((a, b) => b[1].cost - a[1].cost)
      .map(([id, m]) => {
        const valores = computeKpis(totalsFor(cur.ds, (cid) => cid === id), q.kpis);
        const row: KpiRow = { clave: id, etiqueta: m.name, estado: m.status, valores };
        if (prev) {
          const valoresAnterior = computeKpis(totalsFor(prev.ds, (cid) => cid === id), q.kpis);
          row.valoresAnterior = valoresAnterior;
          row.variacion = variations(valores, valoresAnterior, q.kpis);
        }
        return row;
      });
  } else if (q.groupBy === "day") {
    // Días sin filas => null ("Sin dato"), nunca 0.
    filas = eachDay(periodo).map((day) => ({
      clave: day,
      etiqueta: day,
      valores: computeKpis(totalsFor(cur.ds, (_cid, d) => d === day), q.kpis),
    }));
  }

  const fetchedAt = Math.min(cur.fetchedAt, prev?.fetchedAt ?? Number.POSITIVE_INFINITY, leadActionsFetchedAt);

  return {
    periodo,
    periodoAnterior,
    agrupacion: q.groupBy,
    kpis: q.kpis,
    campaignIds: q.campaignIds,
    moneda: "MXN",
    zonaHoraria: timeZone,
    totales,
    totalesAnterior,
    variacion,
    filas,
    sinDatos: cur.ds.metrics.length === 0,
    avisoAtribucion: includesAttributionLag(periodo, today),
    consultadoEn: new Date(Number.isFinite(fetchedAt) ? fetchedAt : Date.now()).toISOString(),
    desdeCache: cur.fromCache && (prev ? prev.fromCache : true) && leadActionsFromCache,
    avisos,
    metodoCuotaImpresiones: METODO_CUOTA_IMPRESIONES,
  };
}
