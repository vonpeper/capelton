// src/lib/google-ads/kpi-catalog.ts
// Definición CENTRAL de los KPIs de Google Ads. Servidor y UI leen de aquí.
//
// Reglas:
// - Los KPIs derivados (CTR, CPC, CPM, CPL, ROAS, tasas) se recalculan SIEMPRE desde
//   totales sumados; nunca se promedian promedios.
// - La cuota de impresiones no es sumable: se pondera por impresiones elegibles
//   (ver METODO_CUOTA_IMPRESIONES).
// - Sin dato => null (en UI "Sin dato"). Nunca un 0 inventado.

import type { BaseTotals, KpiCategory, KpiDefinition, KpiId } from "./types";

/**
 * Categorías de acción de conversión que cuentan como "lead".
 *
 * IMPORTANTE: en la API v26 NO existe una categoría literal `LEAD`
 * (ConversionActionCategoryEnum solo tiene variantes como SUBMIT_LEAD_FORM,
 * PHONE_CALL_LEAD, MESSAGE_LEAD, IMPORTED_LEAD, QUALIFIED_LEAD, CONVERTED_LEAD…).
 * Por defecto se usan las tres categorías de captación directa. Se excluyen
 * QUALIFIED_LEAD / CONVERTED_LEAD (etapas posteriores del mismo lead: contarían doble)
 * e IMPORTED_LEAD (importaciones offline). Ajusta esta lista o usa
 * GOOGLE_ADS_LEAD_ACTION_IDS para incluir acciones concretas.
 */
export const LEAD_CONVERSION_CATEGORIES: readonly string[] = [
  "SUBMIT_LEAD_FORM",
  "PHONE_CALL_LEAD",
  "MESSAGE_LEAD",
];

export const METODO_CUOTA_IMPRESIONES =
  "Ponderada por impresiones elegibles: elegibles = impresiones / cuota; " +
  "cuota agregada = Σ impresiones / Σ elegibles; cuotas perdidas = Σ (elegibles × cuota perdida) / Σ elegibles. " +
  "Solo filas de Búsqueda con cuota reportada e impresiones > 0. Google reporta '< 10 %' como 9.99 %.";

const div = (a: number | null, b: number | null): number | null => {
  if (a === null || b === null || b === 0) return null;
  return a / b;
};
const cost = (t: BaseTotals): number | null => (t.costMicros === null ? null : t.costMicros / 1_000_000);
const pct = (v: number | null): number | null => (v === null ? null : v * 100);

export const KPI_CATEGORIES: { id: KpiCategory; label: string }[] = [
  { id: "gasto", label: "Gasto y alcance" },
  { id: "conversiones", label: "Conversiones" },
  { id: "leads", label: "Leads" },
  { id: "competitividad", label: "Competitividad (Búsqueda)" },
  { id: "llamadas", label: "Llamadas" },
];

export const KPI_CATALOG: readonly KpiDefinition[] = [
  // ───────────── Gasto y alcance ─────────────
  {
    id: "inversion",
    label: "Inversión (MXN)",
    shortLabel: "Inversión",
    category: "gasto",
    gaqlFields: ["metrics.cost_micros"],
    formula: "Σ cost_micros / 1,000,000",
    format: "mxn",
    aggregation: "sum",
    higherIsBetter: null,
    compute: (t) => cost(t),
  },
  {
    id: "impresiones",
    label: "Impresiones",
    category: "gasto",
    gaqlFields: ["metrics.impressions"],
    formula: "Σ impresiones",
    format: "int",
    aggregation: "sum",
    higherIsBetter: true,
    compute: (t) => t.impressions,
  },
  {
    id: "clics",
    label: "Clics",
    category: "gasto",
    gaqlFields: ["metrics.clicks"],
    formula: "Σ clics",
    format: "int",
    aggregation: "sum",
    higherIsBetter: true,
    compute: (t) => t.clicks,
  },
  {
    id: "interacciones",
    label: "Interacciones",
    category: "gasto",
    gaqlFields: ["metrics.interactions"],
    formula: "Σ interacciones",
    format: "int",
    aggregation: "sum",
    higherIsBetter: true,
    compute: (t) => t.interactions,
  },
  {
    id: "ctr",
    label: "CTR (%)",
    shortLabel: "CTR",
    category: "gasto",
    gaqlFields: ["metrics.clicks", "metrics.impressions"],
    formula: "Σ clics / Σ impresiones × 100",
    format: "percent",
    aggregation: "derived",
    higherIsBetter: true,
    compute: (t) => pct(div(t.clicks, t.impressions)),
  },
  {
    id: "cpc",
    label: "CPC promedio (MXN)",
    shortLabel: "CPC prom.",
    category: "gasto",
    gaqlFields: ["metrics.cost_micros", "metrics.clicks"],
    formula: "Inversión / Σ clics",
    format: "mxn",
    aggregation: "derived",
    higherIsBetter: false,
    compute: (t) => div(cost(t), t.clicks),
  },
  {
    id: "cpm",
    label: "CPM promedio (MXN)",
    shortLabel: "CPM prom.",
    category: "gasto",
    gaqlFields: ["metrics.cost_micros", "metrics.impressions"],
    formula: "Inversión / Σ impresiones × 1,000",
    format: "mxn",
    aggregation: "derived",
    higherIsBetter: false,
    compute: (t) => {
      const v = div(cost(t), t.impressions);
      return v === null ? null : v * 1000;
    },
  },

  // ───────────── Conversiones ─────────────
  {
    id: "conversiones",
    label: "Conversiones totales",
    shortLabel: "Conversiones",
    category: "conversiones",
    gaqlFields: ["metrics.conversions"],
    formula: "Σ conversiones (acciones primarias, columna «Conversiones» de Google Ads)",
    format: "decimal",
    aggregation: "sum",
    higherIsBetter: true,
    compute: (t) => t.conversions,
  },
  {
    id: "costoConversion",
    label: "Costo por conversión (MXN)",
    shortLabel: "Costo/conv.",
    category: "conversiones",
    gaqlFields: ["metrics.cost_micros", "metrics.conversions"],
    formula: "Inversión / Σ conversiones",
    format: "mxn",
    aggregation: "derived",
    higherIsBetter: false,
    compute: (t) => div(cost(t), t.conversions),
  },
  {
    id: "tasaConversion",
    label: "Tasa de conversión (%)",
    shortLabel: "Tasa conv.",
    category: "conversiones",
    gaqlFields: ["metrics.conversions", "metrics.interactions"],
    formula: "Σ conversiones / Σ interacciones × 100 (definición de Google Ads)",
    format: "percent",
    aggregation: "derived",
    higherIsBetter: true,
    compute: (t) => pct(div(t.conversions, t.interactions)),
  },
  {
    id: "valorConversion",
    label: "Valor de conversión (MXN)",
    shortLabel: "Valor conv.",
    category: "conversiones",
    gaqlFields: ["metrics.conversions_value"],
    formula: "Σ valor de conversiones",
    format: "mxn",
    aggregation: "sum",
    higherIsBetter: true,
    compute: (t) => t.conversionsValue,
  },
  {
    id: "roas",
    label: "ROAS",
    category: "conversiones",
    gaqlFields: ["metrics.conversions_value", "metrics.cost_micros"],
    formula: "Σ valor de conversión / Inversión",
    format: "ratio",
    aggregation: "derived",
    higherIsBetter: true,
    compute: (t) => div(t.conversionsValue, cost(t)),
  },

  // ───────────── Leads ─────────────
  {
    id: "leads",
    label: "Leads atribuidos",
    shortLabel: "Leads",
    category: "leads",
    gaqlFields: ["metrics.conversions", "segments.conversion_action", "segments.conversion_action_category"],
    formula:
      "Σ conversiones de acciones de lead (categorías LEAD_CONVERSION_CATEGORIES o GOOGLE_ADS_LEAD_ACTION_IDS), consulta separada",
    format: "decimal",
    aggregation: "sum",
    higherIsBetter: true,
    requiresLeads: true,
    compute: (t) => t.leads,
  },
  {
    id: "cpl",
    label: "Costo por lead (CPL, MXN)",
    shortLabel: "CPL",
    category: "leads",
    gaqlFields: ["metrics.cost_micros", "metrics.conversions"],
    formula: "Inversión / leads (null si leads = 0)",
    format: "mxn",
    aggregation: "derived",
    higherIsBetter: false,
    requiresLeads: true,
    compute: (t) => div(cost(t), t.leads),
  },
  {
    id: "tasaLead",
    label: "Tasa de lead (%)",
    shortLabel: "Tasa lead",
    category: "leads",
    gaqlFields: ["metrics.conversions", "metrics.clicks"],
    formula: "Leads / Σ clics × 100",
    format: "percent",
    aggregation: "derived",
    higherIsBetter: true,
    requiresLeads: true,
    compute: (t) => pct(div(t.leads, t.clicks)),
  },

  // ───────────── Competitividad (Búsqueda) ─────────────
  {
    id: "cuotaImpresiones",
    label: "Cuota de impresiones (%)",
    shortLabel: "Cuota impr.",
    category: "competitividad",
    gaqlFields: ["metrics.search_impression_share", "metrics.impressions"],
    formula: "Σ impresiones / Σ impresiones elegibles × 100 (ponderada)",
    format: "percent",
    aggregation: "weighted",
    higherIsBetter: true,
    compute: (t) => (t.isEligible > 0 ? (t.isImpressions / t.isEligible) * 100 : null),
  },
  {
    id: "cuotaPerdidaPresupuesto",
    label: "Cuota perdida por presupuesto (%)",
    shortLabel: "Perdida presup.",
    category: "competitividad",
    gaqlFields: ["metrics.search_budget_lost_impression_share", "metrics.search_impression_share", "metrics.impressions"],
    formula: "Σ (elegibles × cuota perdida) / Σ elegibles × 100 (ponderada)",
    format: "percent",
    aggregation: "weighted",
    higherIsBetter: false,
    compute: (t) =>
      t.isBudgetLostEligible > 0 ? (t.isBudgetLostWeighted / t.isBudgetLostEligible) * 100 : null,
  },
  {
    id: "cuotaPerdidaRanking",
    label: "Cuota perdida por ranking (%)",
    shortLabel: "Perdida ranking",
    category: "competitividad",
    gaqlFields: ["metrics.search_rank_lost_impression_share", "metrics.search_impression_share", "metrics.impressions"],
    formula: "Σ (elegibles × cuota perdida) / Σ elegibles × 100 (ponderada)",
    format: "percent",
    aggregation: "weighted",
    higherIsBetter: false,
    compute: (t) => (t.isRankLostEligible > 0 ? (t.isRankLostWeighted / t.isRankLostEligible) * 100 : null),
  },

  // ───────────── Llamadas ─────────────
  {
    id: "llamadas",
    label: "Llamadas telefónicas",
    shortLabel: "Llamadas",
    category: "llamadas",
    gaqlFields: ["metrics.phone_calls"],
    formula: "Σ llamadas (extensiones/anuncios de llamada)",
    format: "int",
    aggregation: "sum",
    higherIsBetter: true,
    compute: (t) => t.phoneCalls,
  },
];

export const KPI_BY_ID: Readonly<Record<KpiId, KpiDefinition>> = Object.fromEntries(
  KPI_CATALOG.map((k) => [k.id, k])
) as Record<KpiId, KpiDefinition>;

export const ALL_KPI_IDS: readonly KpiId[] = KPI_CATALOG.map((k) => k.id);

export function isKpiId(value: string): value is KpiId {
  return Object.prototype.hasOwnProperty.call(KPI_BY_ID, value);
}

export interface KpiPreset {
  id: string;
  label: string;
  kpis: KpiId[];
}

/** Presets de fábrica. El usuario puede sobrescribirlos (se guardan en localStorage). */
export const DEFAULT_PRESETS: readonly KpiPreset[] = [
  {
    id: "resumen",
    label: "Resumen",
    kpis: ["inversion", "leads", "cpl", "clics", "impresiones", "ctr"],
  },
  {
    id: "rendimiento",
    label: "Rendimiento",
    kpis: ["inversion", "impresiones", "clics", "ctr", "cpc", "cpm", "conversiones", "costoConversion", "tasaConversion"],
  },
  {
    id: "leads",
    label: "Leads y eficiencia",
    kpis: ["inversion", "leads", "cpl", "tasaLead", "conversiones", "costoConversion"],
  },
  {
    id: "competitividad",
    label: "Competitividad",
    kpis: ["cuotaImpresiones", "cuotaPerdidaPresupuesto", "cuotaPerdidaRanking", "impresiones", "ctr"],
  },
];

export const DEFAULT_KPI_SELECTION: readonly KpiId[] = DEFAULT_PRESETS[0].kpis;

/** Calcula los KPIs pedidos a partir de totales base. */
export function computeKpis(totals: BaseTotals, kpis: readonly KpiId[]): Partial<Record<KpiId, number | null>> {
  const out: Partial<Record<KpiId, number | null>> = {};
  for (const id of kpis) {
    const v = KPI_BY_ID[id].compute(totals);
    out[id] = v === null || !Number.isFinite(v) ? null : v;
  }
  return out;
}

/** Variación % (actual vs anterior). null si falta alguno o el anterior es 0. */
export function variationPct(current: number | null | undefined, previous: number | null | undefined): number | null {
  if (current === null || current === undefined || previous === null || previous === undefined) return null;
  if (previous === 0) return null;
  return ((current - previous) / Math.abs(previous)) * 100;
}
