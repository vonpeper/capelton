// GET /api/google-ads/campaigns?refresh=true|false
// Devuelve id, nombre, estado (y canal) de las campañas no eliminadas, para filtrar.
// Solo lectura. Requiere sesión del CMS (401 si falla). Solo disponible en modo `standalone`.
import type { NextRequest } from "next/server";
import { isGoogleAdsRequestAuthorized } from "@/lib/google-ads/auth.server";
import { errorToResponse, jsonError, jsonOk, unauthorized } from "@/lib/google-ads/http.server";
import { listCampaigns } from "@/lib/google-ads/queries.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!isGoogleAdsRequestAuthorized(request)) return unauthorized();

  const refreshRaw = request.nextUrl.searchParams.get("refresh");
  if (refreshRaw !== null && refreshRaw !== "true" && refreshRaw !== "false") {
    return jsonError(400, { codigo: "PARAMETROS", error: "refresh debe ser true o false." });
  }

  try {
    return jsonOk(await listCampaigns(refreshRaw === "true"));
  } catch (err) {
    return errorToResponse(err);
  }
}
