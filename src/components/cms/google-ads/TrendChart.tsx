"use client";

import React, { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { KPI_BY_ID } from "@/lib/google-ads/kpi-catalog";
import { formatAxis, formatKpi } from "@/lib/google-ads/format";
import { formatDayShort } from "@/lib/google-ads/dates";
import type { KpiId, KpiRow } from "@/lib/google-ads/types";

const W = 800;
const H = 260;
const PAD = { l: 64, r: 64, t: 16, b: 32 };
const COLORS = ["#00b140", "#a855f7"] as const;
const NONE = "";

interface Props {
  rows: KpiRow[];
  available: KpiId[];
  trendKpis: KpiId[];
  onTrendKpisChange: (next: KpiId[]) => void;
  loading: boolean;
}

function niceMax(v: number): number {
  if (v <= 0) return 1;
  const exp = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / exp;
  const nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return nf * exp;
}

export default function TrendChart({ rows, available, trendKpis, onTrendKpisChange, loading }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  const series = trendKpis.filter((id) => available.includes(id)).slice(0, 2);

  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;
  const n = rows.length;
  const xAt = (i: number) => (n <= 1 ? PAD.l + innerW / 2 : PAD.l + (i / (n - 1)) * innerW);

  const scales = useMemo(
    () =>
      series.map((id) => {
        const vals = rows.map((r) => r.valores[id]).filter((v): v is number => typeof v === "number");
        const max = niceMax(vals.length ? Math.max(...vals) : 0);
        return { id, max, hasData: vals.length > 0 };
      }),
    [rows, series]
  );

  const yAt = (v: number, max: number) => PAD.t + innerH - (v / max) * innerH;

  const paths = scales.map((s) => {
    // Segmentos continuos; los días "Sin dato" (null) cortan la línea.
    const segs: string[] = [];
    let current = "";
    rows.forEach((r, i) => {
      const v = r.valores[s.id];
      if (typeof v === "number") {
        current += `${current ? "L" : "M"}${xAt(i).toFixed(1)},${yAt(v, s.max).toFixed(1)}`;
      } else if (current) {
        segs.push(current);
        current = "";
      }
    });
    if (current) segs.push(current);
    return segs;
  });

  const labelEvery = Math.max(1, Math.ceil(n / 8));
  const setSlot = (slot: 0 | 1, id: string) => {
    const next = [...series];
    if (id === NONE) next.splice(slot, 1);
    else next[slot] = id as KpiId;
    onTrendKpisChange([...new Set(next.filter(Boolean))].slice(0, 2));
  };

  const selectCls =
    "bg-[#0f1115] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-capelton-green max-w-[14rem]";

  return (
    <div className="bg-[#15181f] rounded-2xl p-5 border border-white/5 shadow-lg space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-capelton-green" />
          Tendencia diaria
        </h3>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[0, 1].map((slot) => (
            <label key={slot} className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[slot] }} />
              <select
                value={series[slot] ?? NONE}
                onChange={(e) => setSlot(slot as 0 | 1, e.target.value)}
                className={selectCls}
                aria-label={slot === 0 ? "KPI principal" : "KPI secundario"}
              >
                <option value={NONE}>{slot === 0 ? "Elige un KPI" : "(ninguno)"}</option>
                {available.map((id) => (
                  <option key={id} value={id} disabled={series.includes(id) && series[slot] !== id}>
                    {KPI_BY_ID[id].label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-[260px] rounded-xl bg-white/5 animate-pulse" />
      ) : series.length === 0 ? (
        <div className="h-[160px] flex items-center justify-center text-xs text-neutral-500 border border-dashed border-white/10 rounded-xl">
          Elige 1 o 2 KPIs de los seleccionados para ver su tendencia.
        </div>
      ) : (
        <div className="relative" onMouseLeave={() => setHover(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Tendencia diaria de KPIs">
            {/* Rejilla y ejes Y */}
            {[0, 0.25, 0.5, 0.75, 1].map((f) => {
              const y = PAD.t + innerH - f * innerH;
              return (
                <g key={f}>
                  <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />
                  {scales[0] && (
                    <text x={PAD.l - 8} y={y + 3} textAnchor="end" fontSize="10" fill={COLORS[0]}>
                      {formatAxis(scales[0].max * f, KPI_BY_ID[scales[0].id].format)}
                    </text>
                  )}
                  {scales[1] && (
                    <text x={W - PAD.r + 8} y={y + 3} textAnchor="start" fontSize="10" fill={COLORS[1]}>
                      {formatAxis(scales[1].max * f, KPI_BY_ID[scales[1].id].format)}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Eje X */}
            {rows.map((r, i) =>
              i % labelEvery === 0 || i === n - 1 ? (
                <text key={r.clave} x={xAt(i)} y={H - 10} textAnchor="middle" fontSize="10" fill="#737373">
                  {formatDayShort(r.clave)}
                </text>
              ) : null
            )}

            {hover !== null && (
              <line x1={xAt(hover)} x2={xAt(hover)} y1={PAD.t} y2={PAD.t + innerH} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 3" />
            )}

            {/* Series */}
            {scales.map((s, si) => (
              <g key={s.id}>
                {paths[si].map((d, k) => (
                  <path key={k} d={d} fill="none" stroke={COLORS[si]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                ))}
                {rows.map((r, i) => {
                  const v = r.valores[s.id];
                  return typeof v === "number" ? (
                    <circle key={r.clave} cx={xAt(i)} cy={yAt(v, s.max)} r={hover === i ? 4 : 2.5} fill={COLORS[si]} />
                  ) : null;
                })}
              </g>
            ))}

            {/* Zonas de hover */}
            {rows.map((r, i) => {
              const half = n <= 1 ? innerW / 2 : innerW / (n - 1) / 2;
              return (
                <rect
                  key={r.clave}
                  x={xAt(i) - half}
                  y={PAD.t}
                  width={half * 2}
                  height={innerH}
                  fill="transparent"
                  onMouseEnter={() => setHover(i)}
                />
              );
            })}
          </svg>

          {hover !== null && rows[hover] && (
            <div
              className="absolute top-2 pointer-events-none px-3 py-2 rounded-xl bg-[#0b0d11]/95 border border-white/10 text-[11px] space-y-0.5 shadow-xl"
              style={{
                left: `${(xAt(hover) / W) * 100}%`,
                transform: xAt(hover) > W / 2 ? "translateX(calc(-100% - 8px))" : "translateX(8px)",
              }}
            >
              <div className="text-neutral-400 font-mono">{rows[hover].clave}</div>
              {scales.map((s, si) => (
                <div key={s.id} className="flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full" style={{ background: COLORS[si] }} />
                  <span className="text-neutral-300">{KPI_BY_ID[s.id].shortLabel ?? KPI_BY_ID[s.id].label}:</span>
                  <span className="text-white font-semibold">{formatKpi(s.id, rows[hover].valores[s.id])}</span>
                </div>
              ))}
            </div>
          )}

          {scales.some((s) => !s.hasData) && (
            <p className="text-[11px] text-neutral-500 mt-2">Algún KPI no tiene datos en el periodo («Sin dato»).</p>
          )}
        </div>
      )}
    </div>
  );
}
