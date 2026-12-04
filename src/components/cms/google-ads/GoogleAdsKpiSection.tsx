"use client";

// Sección "Google Ads KPIs" del CMS (solo lectura).
// - Datos desde /api/google-ads/* (requiere despliegue standalone y sesión validada por servidor).
// - Preferencias (KPIs, presets, tendencia) en localStorage; no escribe en el CMS ni en BD.

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Clock, Download, Info, Megaphone, RefreshCw } from "lucide-react";
import PeriodPicker, { resolvePeriod, type PeriodSelection } from "./PeriodPicker";
import KpiSelector, { orderByCatalog } from "./KpiSelector";
import KpiCards from "./KpiCards";
import CampaignTable, { sortRows, statusLabel, type SortState } from "./CampaignTable";
import TrendChart from "./TrendChart";
import { DEFAULT_KPI_SELECTION, DEFAULT_PRESETS, type KpiPreset } from "@/lib/google-ads/kpi-catalog";
import {
  DEFAULT_TIME_ZONE,
  MAX_RANGE_DAYS,
  daysInclusive,
  formatPeriodLabel,
  includesAttributionLag,
  isValidIsoDate,
  lastCompleteWeek,
  lastNDays,
  todayInTimeZone,
} from "@/lib/google-ads/dates";
import { buildCsv, downloadCsv, formatTime } from "@/lib/google-ads/format";
import { fetchCampaigns, fetchKpis, GoogleAdsClientError } from "@/lib/google-ads/client-api";
import {
  loadPresets,
  loadSelectedKpis,
  loadTrendKpis,
  resetPresets,
  savePresetOverride,
  saveSelectedKpis,
  saveTrendKpis,
} from "@/lib/google-ads/storage";
import type { CampaignSummary, KpiId, KpiResponse } from "@/lib/google-ads/types";

type ToastType = "success" | "error" | "info";

interface Props {
  showToast: (message: string, type: ToastType) => void;
}

interface UiError {
  codigo: string;
  message: string;
}

export default function GoogleAdsKpiSection({ showToast }: Props) {
  const [today] = useState(() => todayInTimeZone(DEFAULT_TIME_ZONE));
  const [selection, setSelection] = useState<PeriodSelection>(() => {
    const week = lastCompleteWeek(today);
    const last7 = lastNDays(7, today);
    return { mode: "week", weekStart: week.inicio, month: today.slice(0, 7), customStart: last7.inicio, customEnd: last7.fin };
  });
  const [compare, setCompare] = useState(true);
  const [campaignId, setCampaignId] = useState<string>("");
  const [campaigns, setCampaigns] = useState<CampaignSummary[]>([]);

  const [selectedKpis, setSelectedKpis] = useState<KpiId[]>([...DEFAULT_KPI_SELECTION]);
  const [presets, setPresets] = useState<KpiPreset[]>(DEFAULT_PRESETS.map((p) => ({ ...p, kpis: [...p.kpis] })));
  const [trendKpis, setTrendKpis] = useState<KpiId[]>([]);
  const [prefsLoaded, setPrefsLoaded] = useState(false);

  const [summary, setSummary] = useState<KpiResponse | null>(null);
  const [daily, setDaily] = useState<KpiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<UiError | null>(null);
  const [sort, setSort] = useState<SortState>({ key: "inversion", dir: "desc" });
  const [refreshTick, setRefreshTick] = useState(0);
  const refreshRequested = useRef(false);

  // ── Preferencias locales ──
  useEffect(() => {
    const kpis = loadSelectedKpis();
    setSelectedKpis(orderByCatalog(kpis));
    setPresets(loadPresets());
    const trend = loadTrendKpis();
    setTrendKpis(trend.length ? trend : kpis.slice(0, 2));
    setPrefsLoaded(true);
  }, []);

  useEffect(() => {
    if (prefsLoaded) saveSelectedKpis(selectedKpis);
  }, [selectedKpis, prefsLoaded]);

  useEffect(() => {
    if (prefsLoaded) saveTrendKpis(trendKpis);
  }, [trendKpis, prefsLoaded]);

  // ── Periodo ──
  const periodo = useMemo(() => resolvePeriod(selection, today), [selection, today]);
  const customError = useMemo(() => {
    if (selection.mode !== "custom") return null;
    if (!isValidIsoDate(periodo.inicio) || !isValidIsoDate(periodo.fin)) return "Elige ambas fechas.";
    if (periodo.inicio > periodo.fin) return "La fecha de inicio no puede ser posterior a la de fin.";
    if (periodo.fin > today) return "El periodo no puede incluir fechas futuras.";
    if (daysInclusive(periodo.inicio, periodo.fin) > MAX_RANGE_DAYS) return `El rango máximo es de ${MAX_RANGE_DAYS} días.`;
    return null;
  }, [selection.mode, periodo, today]);

  // ── Campañas (filtro) ──
  useEffect(() => {
    const ctrl = new AbortController();
    fetchCampaigns(false, ctrl.signal)
      .then((r) => setCampaigns(r.campanas))
      .catch(() => {
        /* el error relevante se muestra con la consulta de KPIs */
      });
    return () => ctrl.abort();
  }, []);

  // ── KPIs ──
  const kpisKey = selectedKpis.join(",");
  useEffect(() => {
    if (!prefsLoaded || customError || selectedKpis.length === 0) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      const refresh = refreshRequested.current;
      refreshRequested.current = false;
      const base = {
        start: periodo.inicio,
        end: periodo.fin,
        kpis: selectedKpis,
        refresh,
        campaignIds: campaignId ? [campaignId] : [],
      };
      try {
        const [s, d] = await Promise.all([
          fetchKpis({ ...base, groupBy: "campaign", compare }, ctrl.signal),
          fetchKpis({ ...base, groupBy: "day", compare: false }, ctrl.signal),
        ]);
        setSummary(s);
        setDaily(d);
        setError(null);
        if (refresh) {
          const throttled = s.avisos.some((a) => a.includes("menos de un minuto"));
          showToast(
            throttled ? "Se actualizó hace menos de un minuto; se muestran datos en caché." : "Datos actualizados desde Google Ads.",
            throttled ? "info" : "success"
          );
        }
        if (s.sinDatos) showToast("La cuenta no tiene datos de Google Ads para este periodo.", "info");
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const e =
          err instanceof GoogleAdsClientError
            ? { codigo: err.codigo, message: err.message }
            : { codigo: "DESCONOCIDO", message: "Ocurrió un error inesperado al consultar Google Ads." };
        setError(e);
        showToast(e.message, "error");
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
    // showToast cambia en cada render del CMS; no debe disparar nuevas consultas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefsLoaded, periodo.inicio, periodo.fin, compare, campaignId, kpisKey, customError, refreshTick]);

  const handleRefresh = () => {
    refreshRequested.current = true;
    setRefreshTick((t) => t + 1);
    fetchCampaigns(true)
      .then((r) => setCampaigns(r.campanas))
      .catch(() => undefined);
  };

  // ── Presets ──
  const handleSavePreset = (presetId: string) => {
    savePresetOverride(presetId, selectedKpis);
    setPresets(loadPresets());
    const label = presets.find((p) => p.id === presetId)?.label ?? presetId;
    showToast(`Preset «${label}» actualizado con ${selectedKpis.length} KPIs.`, "success");
  };
  const handleResetPresets = () => {
    resetPresets();
    setPresets(loadPresets());
    showToast("Presets restaurados a los valores de fábrica.", "info");
  };

  // ── Datos visibles ──
  const dataReady = Boolean(summary) && !loading;
  const shownKpis = selectedKpis;
  const tableRows = useMemo(() => (summary?.filas ? sortRows(summary.filas, sort) : []), [summary, sort]);
  const campaignLabel = campaignId
    ? campaigns.find((c) => c.id === campaignId)?.nombre ?? `Campaña ${campaignId}`
    : "Total del canal (todas las campañas)";
  const showAttributionNote = summary ? summary.avisoAtribucion : includesAttributionLag(periodo, today);

  const handleExport = useCallback(() => {
    if (!summary) return;
    const csv = buildCsv(
      summary,
      shownKpis,
      tableRows.map((r) => ({ ...r, estado: statusLabel(r.estado) })),
      campaignLabel
    );
    downloadCsv(`google-ads-kpis_${summary.periodo.inicio}_${summary.periodo.fin}.csv`, csv);
    showToast("CSV exportado.", "success");
  }, [summary, shownKpis, tableRows, campaignLabel, showToast]);

  return (
    <div className="space-y-6 animate-fade-in text-neutral-100">
      {/* Encabezado */}
      <div className="bg-gradient-to-r from-[#12161f] via-[#161d2b] to-[#12161f] rounded-3xl p-6 sm:p-7 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              Solo lectura · Cuenta México
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
              <Megaphone className="w-6 h-6 text-purple-400" />
              Google Ads · KPIs de marketing
            </h2>
            <p className="text-sm text-neutral-400 max-w-2xl leading-relaxed">
              Cifras consultadas directamente a la API de Google Ads, sin necesidad de entrar a la cuenta.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading || Boolean(customError) || selectedKpis.length === 0}
                className="px-4 py-2.5 rounded-xl bg-capelton-green hover:bg-emerald-400 text-black font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20 cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                Actualizar
              </button>
              <button
                type="button"
                onClick={handleExport}
                disabled={!dataReady || Boolean(error)}
                className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs flex items-center gap-2 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Download className="w-3.5 h-3.5" />
                Exportar CSV
              </button>
            </div>
            <div className="text-[11px] text-neutral-400 flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              {summary
                ? `Consultado a las ${formatTime(summary.consultadoEn)}${summary.desdeCache ? " (caché)" : ""} · ${summary.zonaHoraria}`
                : "Sin consultas todavía"}
            </div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-[#15181f] rounded-2xl p-4 sm:p-5 border border-white/5 shadow-lg grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4">
        <PeriodPicker value={selection} onChange={setSelection} today={today} periodo={periodo} customError={customError} />
        <div className="flex flex-col gap-3 text-xs lg:items-end">
          <select
            value={campaignId}
            onChange={(e) => setCampaignId(e.target.value)}
            className="bg-[#0f1115] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-capelton-green max-w-xs"
            aria-label="Alcance"
          >
            <option value="">Total del canal</option>
            {campaigns.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre} {c.estado !== "ENABLED" ? `(${statusLabel(c.estado)})` : ""}
              </option>
            ))}
          </select>
          <label className="inline-flex items-center gap-2 text-neutral-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={compare}
              onChange={(e) => setCompare(e.target.checked)}
              className="accent-[#00b140] w-3.5 h-3.5"
            />
            Comparar con periodo anterior
          </label>
          {compare && summary?.periodoAnterior && (
            <span className="text-[11px] text-neutral-500">vs. {formatPeriodLabel(summary.periodoAnterior)}</span>
          )}
        </div>
      </div>

      <KpiSelector
        selected={selectedKpis}
        onChange={setSelectedKpis}
        presets={presets}
        onSavePreset={handleSavePreset}
        onResetPresets={handleResetPresets}
      />

      {/* Avisos */}
      {showAttributionNote && (
        <p className="text-[11px] text-neutral-400 flex items-start gap-1.5">
          <Info className="w-3.5 h-3.5 mt-px text-amber-400 shrink-0" />
          El periodo incluye días recientes: las cifras pueden cambiar en los próximos días por el retraso de atribución de conversiones.
        </p>
      )}
      {summary?.avisos.map((a) => (
        <p key={a} className="text-[11px] text-amber-300/90 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 mt-px shrink-0" />
          {a}
        </p>
      ))}

      {error && (
        <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-px" />
          <div className="space-y-1">
            <p className="font-semibold">No se pudieron obtener los datos de Google Ads</p>
            <p className="text-rose-200/80">{error.message}</p>
          </div>
        </div>
      )}

      {selectedKpis.length === 0 ? (
        <div className="p-8 text-center text-neutral-500 text-xs border border-dashed border-white/10 rounded-2xl">
          Selecciona al menos un KPI en «Elegir KPIs» o aplica un preset.
        </div>
      ) : (
        <>
          {/* 1. Tarjetas */}
          <KpiCards
            kpis={shownKpis}
            totales={dataReady && !error ? summary!.totales : {}}
            totalesAnterior={dataReady && !error ? summary!.totalesAnterior : null}
            variacion={dataReady && !error ? summary!.variacion : null}
            loading={loading || (!summary && !error)}
            metodoCuota={summary?.metodoCuotaImpresiones ?? null}
          />

          {/* 2. Tabla por campaña */}
          <div className="bg-[#15181f] rounded-2xl p-5 border border-white/5 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">Detalle por campaña</h3>
              <span className="text-[11px] text-neutral-500">{campaignLabel}</span>
            </div>
            <CampaignTable
              kpis={shownKpis}
              rows={error ? [] : tableRows}
              totales={summary && !error ? summary.totales : {}}
              showVariation={Boolean(summary?.totalesAnterior) && !error}
              sort={sort}
              onSortChange={setSort}
              loading={loading || (!summary && !error)}
            />
          </div>

          {/* 3. Tendencia diaria */}
          <TrendChart
            rows={daily?.filas && !error ? daily.filas : []}
            available={shownKpis}
            trendKpis={trendKpis}
            onTrendKpisChange={setTrendKpis}
            loading={loading || (!daily && !error)}
          />
        </>
      )}
    </div>
  );
}
