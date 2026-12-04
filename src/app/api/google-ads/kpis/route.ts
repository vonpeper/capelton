// GET /api/google-ads/kpis
// Params: start, end (YYYY-MM-DD), kpis (ids separados por coma), groupBy=total|campaign|day,
//         compare=true|false, refresh=true|false, campaignIds (opcional, ids separados por coma).
// Solo lectura. Requiere sesión del CMS (401 si falla). Solo disponible en modo `standalone`.
import type { NextRequest } from "next/server";
import { isGoogleAdsRequestAuthorized } from "@/lib/google-ads/auth.server";
import { errorToResponse, jsonError, jsonOk, unauthorized } from "@/lib/google-ads/http.server";
import { getKpis } from "@/lib/google-ads/queries.server";
import { DEFAULT_KPI_SELECTION, isKpiId } from "@/lib/google-ads/kpi-catalog";
import type { GroupBy, KpiId } from "@/lib/google-ads/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GROUP_BY: readonly GroupBy[] = ["total", "campaign", "day"];
const MAX_CAMPAIGN_IDS = 50;

function parseBool(v: string | null): boolean | null {
  if (v === null || v === "") return false;
  if (v === "true") return true;
  if (v === "false") return false;
  return null;
}

export async function GET(request: NextRequest) {
  if (!isGoogleAdsRequestAuthorized(request)) return unauthorized();

  const sp = request.nextUrl.searchParams;

  // kpis
  const kpisRaw = (sp.get("kpis") || "").split(",").map((s) => s.trim()).filter(Boolean);
  const invalidKpis = kpisRaw.filter((k) => !isKpiId(k));
  if (invalidKpis.length) {
    return jsonError(400, { codigo: "PARAMETROS", error: `KPIs desconocidos: ${invalidKpis.join(", ")}.` });
  }
  const kpis: KpiId[] = kpisRaw.length ? [...new Set(kpisRaw as KpiId[])] : [...DEFAULT_KPI_SELECTION];

  // groupBy
  const groupByRaw = sp.get("groupBy") || "total";
  if (!GROUP_BY.includes(groupByRaw as GroupBy)) {
    return jsonError(400, { codigo: "PARAMETROS", error: "groupBy debe ser total, campaign o day." });
  }

  // compare / refresh
  const compare = parseBool(sp.get("compare"));
  const refresh = parseBool(sp.get("refresh"));
  if (compare === null || refresh === null) {
    return jsonError(400, { codigo: "PARAMETROS", error: "compare y refresh deben ser true o false." });
  }

  // campaignIds
  const campaignIds = (sp.get("campaignIds") || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (campaignIds.some((id) => !/^\d{1,20}$/.test(id)) || campaignIds.length > MAX_CAMPAIGN_IDS) {
    return jsonError(400, {
      codigo: "PARAMETROS",
      error: `campaignIds debe ser una lista de hasta ${MAX_CAMPAIGN_IDS} IDs numéricos.`,
    });
  }

  try {
    const data = await getKpis({
      start: sp.get("start") || "",
      end: sp.get("end") || "",
      kpis,
      groupBy: groupByRaw as GroupBy,
      compare,
      refresh,
      campaignIds: [...new Set(campaignIds)].sort(),
    });
    return jsonOk(data);
  } catch (err) {
    return errorToResponse(err);
  }
}
