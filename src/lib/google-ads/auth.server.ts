// src/lib/google-ads/auth.server.ts
// Autorización de los endpoints /api/google-ads/*.
//
// 1) Reutiliza `isCmsAuthorized` (mecanismo existente del CMS, sin modificarlo).
// 2) Además exige que el token sea EXACTAMENTE `process.env.CMS_ADMIN_SECRET` y que esa
//    variable exista. Así, los secretos de respaldo escritos en src/lib/cms/auth.ts no
//    sirven para consultar datos de Google Ads.
import "server-only";
import crypto from "crypto";
import type { NextRequest } from "next/server";
import { isCmsAuthorized } from "@/lib/cms/auth";

function extractToken(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization");
  const bearer = authHeader?.startsWith("Bearer ") ? authHeader.substring(7).trim() : null;
  return bearer || request.headers.get("x-cms-secret")?.trim() || request.headers.get("x-admin-token")?.trim() || null;
}

export function isGoogleAdsRequestAuthorized(request: NextRequest): boolean {
  if (!isCmsAuthorized(request)) return false;

  const envSecret = process.env.CMS_ADMIN_SECRET?.trim();
  const token = extractToken(request);
  if (!envSecret || !token) return false;

  const a = Buffer.from(token, "utf-8");
  const b = Buffer.from(envSecret, "utf-8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
