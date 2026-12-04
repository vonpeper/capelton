// src/lib/google-ads/client-api.ts
// Llamadas del navegador a /api/google-ads/* reutilizando el token de sesión del CMS
// (mismo patrón que CMSContext: Authorization Bearer + x-cms-secret).

import type { ApiErrorBody, CampaignsResponse, GoogleAdsErrorCode, GroupBy, KpiId, KpiResponse } from "./types";

export class GoogleAdsClientError extends Error {
  readonly codigo: GoogleAdsErrorCode | "NO_DISPONIBLE";
  constructor(codigo: GoogleAdsErrorCode | "NO_DISPONIBLE", message: string) {
    super(message);
    this.codigo = codigo;
  }
}

/** Mensajes de respaldo en español si el servidor no envía uno. */
const FALLBACK_MESSAGES: Record<GoogleAdsErrorCode | "NO_DISPONIBLE", string> = {
  NO_AUTORIZADO: "Tu sesión no está validada por el servidor. Cierra sesión y vuelve a entrar al CMS.",
  PARAMETROS: "Los parámetros de la consulta no son válidos.",
  CONFIGURACION: "La integración con Google Ads no está configurada en el servidor.",
  TOKEN_EXPIRADO: "El acceso a Google Ads expiró o fue revocado. Hay que generar un nuevo refresh token.",
  SIN_PERMISOS: "La cuenta autorizada no tiene permisos sobre la cuenta de Google Ads configurada.",
  NIVEL_ACCESO: "El proyecto de Google Cloud solo tiene acceso de prueba a la API de Google Ads (falta «Explorer access»).",
  CUOTA: "Se excedió la cuota de la API de Google Ads. Intenta de nuevo en unos minutos.",
  MONEDA: "La cuenta de Google Ads no está en MXN.",
  CONSULTA: "Google Ads rechazó la consulta.",
  RED: "No se pudo conectar con Google Ads.",
  DESCONOCIDO: "Ocurrió un error inesperado al consultar Google Ads.",
  NO_DISPONIBLE:
    "El servicio de datos de Google Ads no está disponible en este despliegue (sitio estático sin servidor). Requiere el modo standalone.",
};

function authHeaders(): Record<string, string> {
  const token = typeof window !== "undefined" ? sessionStorage.getItem("capelton_cms_token") || "" : "";
  return token ? { Authorization: `Bearer ${token}`, "x-cms-secret": token } : {};
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { headers: authHeaders(), cache: "no-store", signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new GoogleAdsClientError("RED", "No se pudo conectar con el servidor del CMS.");
  }

  // En el export estático Nginx devuelve index.html (200 text/html) o 404/405: no hay API.
  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new GoogleAdsClientError("NO_DISPONIBLE", FALLBACK_MESSAGES.NO_DISPONIBLE);
  }

  const body = (await res.json().catch(() => null)) as (T & Partial<ApiErrorBody>) | null;
  if (!res.ok || !body) {
    const codigo = (body?.codigo as GoogleAdsErrorCode) || "DESCONOCIDO";
    throw new GoogleAdsClientError(codigo, body?.error || FALLBACK_MESSAGES[codigo] || FALLBACK_MESSAGES.DESCONOCIDO);
  }
  return body;
}

export interface FetchKpisParams {
  start: string;
  end: string;
  kpis: KpiId[];
  groupBy: GroupBy;
  compare: boolean;
  refresh: boolean;
  campaignIds: string[];
}

export function fetchKpis(p: FetchKpisParams, signal?: AbortSignal): Promise<KpiResponse> {
  const qs = new URLSearchParams({
    start: p.start,
    end: p.end,
    kpis: p.kpis.join(","),
    groupBy: p.groupBy,
    compare: String(p.compare),
    refresh: String(p.refresh),
  });
  if (p.campaignIds.length) qs.set("campaignIds", p.campaignIds.join(","));
  return getJson<KpiResponse>(`/api/google-ads/kpis?${qs.toString()}`, signal);
}

export function fetchCampaigns(refresh = false, signal?: AbortSignal): Promise<CampaignsResponse> {
  return getJson<CampaignsResponse>(`/api/google-ads/campaigns?refresh=${refresh}`, signal);
}
