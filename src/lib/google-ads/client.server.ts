// src/lib/google-ads/client.server.ts
// Cliente mínimo de la REST API de Google Ads con `fetch` nativo (sin dependencias).
// - OAuth 2.0 con refresh token (access token cacheado en memoria hasta su expiración).
// - SOLO LECTURA: únicamente `googleAds:searchStream` con consultas GAQL `SELECT`.
//   Este módulo no expone ni implementa ningún método `mutate`.
import "server-only";
import type { GoogleAdsErrorCode } from "./types";

/**
 * Versión vigente verificada en https://developers.google.com/google-ads/api/docs/sunset-dates
 * (28-nov-2026): v26 es la última (lanzada 14-oct-2026, sunset nov-2027).
 * Al actualizar, revisa la guía de cambios incompatibles antes de subir el número.
 */
export const GOOGLE_ADS_API_VERSION = "v26";
const API_BASE = `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}`;
const OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token";
const REQUEST_TIMEOUT_MS = 30_000;

export class GoogleAdsError extends Error {
  readonly codigo: GoogleAdsErrorCode;
  readonly status: number;
  constructor(codigo: GoogleAdsErrorCode, message: string, status: number) {
    super(message);
    this.name = "GoogleAdsError";
    this.codigo = codigo;
    this.status = status;
  }
}

interface GoogleAdsConfig {
  /**
   * OPCIONAL. Google dio de baja los developer tokens el 9-sep-2026: el encabezado se
   * ignora y el nivel de acceso lo determina el proyecto de Google Cloud dueño del OAuth
   * client. Google anunció que una versión mayor futura RECHAZARÁ el encabezado, así que
   * solo se envía si la variable está definida. Recomendado: dejarla vacía.
   */
  developerToken: string | null;
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  customerId: string;
  loginCustomerId: string | null;
  leadActionIds: string[];
}

/** Lee la configuración SOLO de variables de entorno del servidor. Sin valores de respaldo. */
export function getGoogleAdsConfig(): GoogleAdsConfig {
  const env = process.env;
  const required = {
    GOOGLE_ADS_CLIENT_ID: env.GOOGLE_ADS_CLIENT_ID?.trim(),
    GOOGLE_ADS_CLIENT_SECRET: env.GOOGLE_ADS_CLIENT_SECRET?.trim(),
    GOOGLE_ADS_REFRESH_TOKEN: env.GOOGLE_ADS_REFRESH_TOKEN?.trim(),
    GOOGLE_ADS_CUSTOMER_ID: env.GOOGLE_ADS_CUSTOMER_ID?.trim(),
  };
  const missing = Object.entries(required)
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) {
    throw new GoogleAdsError(
      "CONFIGURACION",
      `Falta configurar en el servidor: ${missing.join(", ")}.`,
      500
    );
  }

  const customerId = required.GOOGLE_ADS_CUSTOMER_ID!;
  if (!/^\d{10}$/.test(customerId)) {
    throw new GoogleAdsError(
      "CONFIGURACION",
      "GOOGLE_ADS_CUSTOMER_ID debe tener 10 dígitos, sin guiones.",
      500
    );
  }
  const loginRaw = env.GOOGLE_ADS_LOGIN_CUSTOMER_ID?.trim() || null;
  if (loginRaw && !/^\d{10}$/.test(loginRaw)) {
    throw new GoogleAdsError(
      "CONFIGURACION",
      "GOOGLE_ADS_LOGIN_CUSTOMER_ID debe tener 10 dígitos, sin guiones (o dejarse vacío si no es MCC).",
      500
    );
  }
  const leadActionIds = (env.GOOGLE_ADS_LEAD_ACTION_IDS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (leadActionIds.some((id) => !/^\d+$/.test(id))) {
    throw new GoogleAdsError(
      "CONFIGURACION",
      "GOOGLE_ADS_LEAD_ACTION_IDS debe ser una lista de IDs numéricos separados por comas.",
      500
    );
  }

  return {
    developerToken: env.GOOGLE_ADS_DEVELOPER_TOKEN?.trim() || null,
    clientId: required.GOOGLE_ADS_CLIENT_ID!,
    clientSecret: required.GOOGLE_ADS_CLIENT_SECRET!,
    refreshToken: required.GOOGLE_ADS_REFRESH_TOKEN!,
    customerId,
    loginCustomerId: loginRaw,
    leadActionIds,
  };
}

// ───────────── OAuth ─────────────

const g = globalThis as typeof globalThis & {
  __capeltonGoogleAdsToken?: { accessToken: string; expiresAt: number; fingerprint: string };
};

async function fetchWithTimeout(url: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
  } catch (err: unknown) {
    const aborted = err instanceof Error && err.name === "AbortError";
    throw new GoogleAdsError(
      "RED",
      aborted
        ? "Google Ads tardó demasiado en responder. Intenta de nuevo."
        : "No se pudo conectar con Google Ads. Revisa la conectividad del servidor.",
      504
    );
  } finally {
    clearTimeout(timer);
  }
}

async function getAccessToken(cfg: GoogleAdsConfig): Promise<string> {
  // La huella evita reutilizar un token si cambian las credenciales en caliente.
  const fingerprint = `${cfg.clientId}:${cfg.refreshToken.slice(-8)}`;
  const cachedToken = g.__capeltonGoogleAdsToken;
  if (cachedToken && cachedToken.fingerprint === fingerprint && cachedToken.expiresAt > Date.now()) {
    return cachedToken.accessToken;
  }

  const body = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: cfg.clientId,
    client_secret: cfg.clientSecret,
    refresh_token: cfg.refreshToken,
  });
  const res = await fetchWithTimeout(OAUTH_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  const json = (await res.json().catch(() => null)) as
    | { access_token?: string; expires_in?: number; error?: string; error_description?: string }
    | null;

  if (!res.ok || !json?.access_token) {
    const err = json?.error;
    console.error("[google-ads] OAuth error:", res.status, err, json?.error_description);
    if (err === "invalid_grant") {
      throw new GoogleAdsError(
        "TOKEN_EXPIRADO",
        "El acceso a Google Ads expiró o fue revocado. Genera un nuevo GOOGLE_ADS_REFRESH_TOKEN (ver docs/google-ads-setup.md).",
        502
      );
    }
    if (err === "invalid_client" || err === "unauthorized_client") {
      throw new GoogleAdsError(
        "CONFIGURACION",
        "El OAuth client (GOOGLE_ADS_CLIENT_ID / GOOGLE_ADS_CLIENT_SECRET) no es válido o no corresponde al refresh token.",
        500
      );
    }
    throw new GoogleAdsError("DESCONOCIDO", "No se pudo obtener un token de acceso de Google.", 502);
  }

  const ttlSec = typeof json.expires_in === "number" ? json.expires_in : 3600;
  g.__capeltonGoogleAdsToken = {
    accessToken: json.access_token,
    expiresAt: Date.now() + Math.max(60, ttlSec - 120) * 1000,
    fingerprint,
  };
  return json.access_token;
}

// ───────────── Errores de la API ─────────────

interface GoogleAdsApiErrorDetailError {
  errorCode?: Record<string, string>;
  message?: string;
}
interface GoogleAdsApiError {
  code?: number;
  message?: string;
  status?: string;
  details?: Array<{ "@type"?: string; errors?: GoogleAdsApiErrorDetailError[]; requestId?: string }>;
}

function extractApiError(payload: unknown): GoogleAdsApiError | null {
  // searchStream puede devolver el error envuelto en un arreglo.
  const node = Array.isArray(payload) ? payload.find((p) => p && typeof p === "object" && "error" in p) : payload;
  if (node && typeof node === "object" && "error" in node) {
    return (node as { error: GoogleAdsApiError }).error;
  }
  return null;
}

function mapApiError(httpStatus: number, apiError: GoogleAdsApiError | null): GoogleAdsError {
  const codes: string[] = [];
  for (const d of apiError?.details ?? []) {
    for (const e of d.errors ?? []) {
      for (const [kind, value] of Object.entries(e.errorCode ?? {})) codes.push(`${kind}:${value}`);
    }
  }
  const has = (needle: string) => codes.some((c) => c.includes(needle));

  if (has("quotaError") || httpStatus === 429 || apiError?.status === "RESOURCE_EXHAUSTED") {
    return new GoogleAdsError(
      "CUOTA",
      "Se excedió la cuota de la API de Google Ads. Espera unos minutos e intenta de nuevo.",
      429
    );
  }
  if (
    has("CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION") ||
    has("DEVELOPER_TOKEN_NOT_APPROVED") ||
    has("DEVELOPER_TOKEN_PROHIBITED")
  ) {
    return new GoogleAdsError(
      "NIVEL_ACCESO",
      "El proyecto de Google Cloud del OAuth client solo tiene acceso de prueba a la API de Google Ads. " +
        "Solicita «Explorer access» en Google Cloud Console › Google Ads API › Overview (ver docs/google-ads-setup.md).",
      502
    );
  }
  if (has("DEVELOPER_TOKEN")) {
    return new GoogleAdsError(
      "CONFIGURACION",
      "Google Ads rechazó GOOGLE_ADS_DEVELOPER_TOKEN. Los developer tokens ya no son necesarios: deja la variable vacía.",
      500
    );
  }
  if (has("OAUTH_TOKEN") || has("authenticationError:GOOGLE_ACCOUNT") || httpStatus === 401) {
    return new GoogleAdsError(
      "TOKEN_EXPIRADO",
      "El token de Google Ads expiró o fue revocado. Genera un nuevo refresh token (ver docs/google-ads-setup.md).",
      502
    );
  }
  if (
    has("authorizationError") ||
    has("NOT_ADS_USER") ||
    has("CUSTOMER_NOT_FOUND") ||
    httpStatus === 403
  ) {
    return new GoogleAdsError(
      "SIN_PERMISOS",
      "El usuario autorizado no tiene permisos sobre la cuenta de Google Ads configurada (revisa GOOGLE_ADS_CUSTOMER_ID y, si aplica, GOOGLE_ADS_LOGIN_CUSTOMER_ID del MCC).",
      502
    );
  }
  if (has("queryError") || has("requestError") || httpStatus === 400) {
    return new GoogleAdsError(
      "CONSULTA",
      "Google Ads rechazó la consulta. Revisa los registros del servidor para más detalle.",
      502
    );
  }
  return new GoogleAdsError("DESCONOCIDO", "Google Ads respondió con un error inesperado.", 502);
}

// ───────────── searchStream (solo lectura) ─────────────

export type GoogleAdsRow = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

/**
 * Ejecuta una consulta GAQL de SOLO LECTURA y devuelve todas las filas.
 * Rechaza cualquier cosa que no sea un `SELECT`.
 */
export async function searchStream(query: string): Promise<GoogleAdsRow[]> {
  const q = query.trim();
  if (!/^SELECT\s/i.test(q)) {
    throw new GoogleAdsError("CONSULTA", "Solo se permiten consultas GAQL de lectura (SELECT).", 500);
  }

  const cfg = getGoogleAdsConfig();
  const accessToken = await getAccessToken(cfg);
  const headers: Record<string, string> = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
  if (cfg.developerToken) headers["developer-token"] = cfg.developerToken;
  if (cfg.loginCustomerId) headers["login-customer-id"] = cfg.loginCustomerId;

  const res = await fetchWithTimeout(`${API_BASE}/customers/${cfg.customerId}/googleAds:searchStream`, {
    method: "POST",
    headers,
    body: JSON.stringify({ query: q }),
  });

  const payload: unknown = await res.json().catch(() => null);
  const apiError = extractApiError(payload);
  if (!res.ok || apiError) {
    const requestId = apiError?.details?.find((d) => d.requestId)?.requestId;
    console.error(
      "[google-ads] searchStream error:",
      res.status,
      apiError?.status,
      apiError?.message,
      requestId ? `requestId=${requestId}` : "",
      JSON.stringify(apiError?.details?.flatMap((d) => d.errors?.map((e) => e.errorCode) ?? []) ?? [])
    );
    throw mapApiError(res.status, apiError);
  }

  // Respuesta: arreglo de lotes { results: [...] }.
  const batches = Array.isArray(payload) ? payload : payload ? [payload] : [];
  const rows: GoogleAdsRow[] = [];
  for (const b of batches) {
    const results = (b as { results?: GoogleAdsRow[] })?.results;
    if (Array.isArray(results)) rows.push(...results);
  }
  return rows;
}
