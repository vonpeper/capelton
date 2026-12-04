// src/lib/google-ads/http.server.ts
// Respuestas HTTP comunes para /api/google-ads/*.
import "server-only";
import { NextResponse } from "next/server";
import { GoogleAdsError } from "./client.server";
import type { ApiErrorBody } from "./types";

/** Datos privados: nunca cachear en navegador, Cloudflare ni proxies. */
export const NO_STORE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
} as const;

export function jsonOk<T>(body: T): NextResponse {
  return NextResponse.json(body, { status: 200, headers: NO_STORE_HEADERS });
}

export function jsonError(status: number, body: ApiErrorBody): NextResponse {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

export function unauthorized(): NextResponse {
  return jsonError(401, {
    codigo: "NO_AUTORIZADO",
    error: "Tu sesión no está validada por el servidor. Cierra sesión y vuelve a entrar al CMS.",
  });
}

export function errorToResponse(err: unknown): NextResponse {
  if (err instanceof GoogleAdsError) {
    return jsonError(err.status, { codigo: err.codigo, error: err.message });
  }
  console.error("[google-ads] Error no controlado:", err);
  return jsonError(500, {
    codigo: "DESCONOCIDO",
    error: "Error interno al consultar Google Ads.",
  });
}
