// src/lib/google-ads/types.ts
// Tipos compartidos (cliente + servidor) de la sección "Google Ads KPIs" del CMS.
// Este módulo NO debe importar nada de servidor.

export type KpiCategory = "gasto" | "conversiones" | "leads" | "competitividad" | "llamadas";

/** mxn = moneda, int = entero, decimal = hasta 2 decimales, percent = valor ya expresado en %, ratio = multiplicador (ROAS). */
export type KpiFormat = "mxn" | "int" | "decimal" | "percent" | "ratio";

/** sum = sumable; derived = se recalcula desde totales; weighted = ponderado (cuota de impresiones). */
export type KpiAggregation = "sum" | "derived" | "weighted";

export type KpiId =
  // Gasto y alcance
  | "inversion"
  | "impresiones"
  | "clics"
  | "interacciones"
  | "ctr"
  | "cpc"
  | "cpm"
  // Conversiones
  | "conversiones"
  | "costoConversion"
  | "tasaConversion"
  | "valorConversion"
  | "roas"
  // Leads
  | "leads"
  | "cpl"
  | "tasaLead"
  // Competitividad (Búsqueda)
  | "cuotaImpresiones"
  | "cuotaPerdidaPresupuesto"
  | "cuotaPerdidaRanking"
  // Llamadas
  | "llamadas";

export type GroupBy = "total" | "campaign" | "day";

/**
 * Totales base (crudos) a partir de los cuales se calcula cualquier KPI.
 * `null` = no hay dato (nunca se sustituye por 0).
 */
export interface BaseTotals {
  costMicros: number | null;
  impressions: number | null;
  clicks: number | null;
  interactions: number | null;
  conversions: number | null;
  conversionsValue: number | null;
  phoneCalls: number | null;
  /** null si no se consultaron leads o si no hay acciones de conversión de lead configuradas. */
  leads: number | null;
  /** Cuota de impresiones ponderada: Σ impresiones de filas con cuota válida. */
  isImpressions: number;
  /** Σ impresiones elegibles estimadas (impresiones / cuota) de esas filas. */
  isEligible: number;
  /** Σ (elegibles × cuota perdida por presupuesto). */
  isBudgetLostWeighted: number;
  /** Σ elegibles de filas con cuota perdida por presupuesto válida. */
  isBudgetLostEligible: number;
  /** Σ (elegibles × cuota perdida por ranking). */
  isRankLostWeighted: number;
  /** Σ elegibles de filas con cuota perdida por ranking válida. */
  isRankLostEligible: number;
}

export interface KpiDefinition {
  id: KpiId;
  label: string;
  shortLabel?: string;
  category: KpiCategory;
  /** Campos GAQL de los que depende (documentación + trazabilidad). */
  gaqlFields: string[];
  /** Fórmula legible. */
  formula: string;
  format: KpiFormat;
  aggregation: KpiAggregation;
  /** true = subir es bueno; false = subir es malo; null = neutro (p. ej. inversión). */
  higherIsBetter: boolean | null;
  /** Requiere la consulta separada de leads. */
  requiresLeads?: boolean;
  description?: string;
  compute: (t: BaseTotals) => number | null;
}

export type KpiValues = Partial<Record<KpiId, number | null>>;

export interface Periodo {
  inicio: string; // YYYY-MM-DD
  fin: string; // YYYY-MM-DD
}

export interface KpiRow {
  /** campaign.id o fecha YYYY-MM-DD. */
  clave: string;
  etiqueta: string;
  estado?: string | null;
  valores: KpiValues;
  valoresAnterior?: KpiValues;
  variacion?: KpiValues;
}

export interface KpiResponse {
  periodo: Periodo;
  periodoAnterior: Periodo | null;
  agrupacion: GroupBy;
  kpis: KpiId[];
  campaignIds: string[];
  moneda: "MXN";
  zonaHoraria: string;
  totales: KpiValues;
  totalesAnterior: KpiValues | null;
  variacion: KpiValues | null;
  /** Solo para groupBy=campaign|day. */
  filas: KpiRow[] | null;
  /** true si el periodo no tiene ninguna fila de datos en Google Ads. */
  sinDatos: boolean;
  /** true si el periodo incluye hoy o los últimos 3 días (retraso de atribución). */
  avisoAtribucion: boolean;
  /** ISO: cuándo se obtuvieron los datos de Google Ads (no cuándo se sirvió la respuesta). */
  consultadoEn: string;
  desdeCache: boolean;
  /** Avisos informativos en español (refresco limitado, leads no configurados, etc.). */
  avisos: string[];
  metodoCuotaImpresiones: string;
}

export interface CampaignSummary {
  id: string;
  nombre: string;
  estado: string;
  canal: string | null;
}

export interface CampaignsResponse {
  campanas: CampaignSummary[];
  consultadoEn: string;
  desdeCache: boolean;
}

export type GoogleAdsErrorCode =
  | "NO_AUTORIZADO"
  | "PARAMETROS"
  | "CONFIGURACION"
  | "TOKEN_EXPIRADO"
  | "SIN_PERMISOS"
  | "NIVEL_ACCESO"
  | "CUOTA"
  | "MONEDA"
  | "CONSULTA"
  | "RED"
  | "DESCONOCIDO";

export interface ApiErrorBody {
  error: string;
  codigo: GoogleAdsErrorCode;
}
