"use client";

import React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { KPI_BY_ID } from "@/lib/google-ads/kpi-catalog";
import { formatKpi, SIN_DATO } from "@/lib/google-ads/format";
import type { KpiId, KpiRow, KpiValues } from "@/lib/google-ads/types";
import { VariationBadge } from "./KpiCards";

export type SortKey = "etiqueta" | KpiId;
export interface SortState {
  key: SortKey;
  dir: "asc" | "desc";
}

const STATUS_LABEL: Record<string, string> = {
  ENABLED: "Activa",
  PAUSED: "Pausada",
  REMOVED: "Eliminada",
};

export function statusLabel(s: string | null | undefined): string {
  return s ? STATUS_LABEL[s] ?? s : "";
}

/** Orden estable; los "Sin dato" siempre al final. */
export function sortRows(rows: KpiRow[], sort: SortState): KpiRow[] {
  const mult = sort.dir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    if (sort.key === "etiqueta") return a.etiqueta.localeCompare(b.etiqueta, "es-MX") * mult;
    const va = a.valores[sort.key];
    const vb = b.valores[sort.key];
    const na = va === null || va === undefined;
    const nb = vb === null || vb === undefined;
    if (na && nb) return 0;
    if (na) return 1;
    if (nb) return -1;
    return ((va as number) - (vb as number)) * mult;
  });
}

interface Props {
  kpis: KpiId[];
  rows: KpiRow[];
  totales: KpiValues;
  showVariation: boolean;
  sort: SortState;
  onSortChange: (s: SortState) => void;
  loading: boolean;
}

export default function CampaignTable({ kpis, rows, totales, showVariation, sort, onSortChange, loading }: Props) {
  const clickHeader = (key: SortKey) => {
    if (sort.key === key) onSortChange({ key, dir: sort.dir === "asc" ? "desc" : "asc" });
    else onSortChange({ key, dir: key === "etiqueta" ? "asc" : "desc" });
  };

  const SortIcon = ({ k }: { k: SortKey }) =>
    sort.key !== k ? (
      <ArrowUpDown className="w-3 h-3 opacity-40" />
    ) : sort.dir === "asc" ? (
      <ArrowUp className="w-3 h-3 text-capelton-green" />
    ) : (
      <ArrowDown className="w-3 h-3 text-capelton-green" />
    );

  const cell = (id: KpiId, v: number | null | undefined) =>
    v === null || v === undefined ? <span className="text-neutral-500">{SIN_DATO}</span> : formatKpi(id, v);

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/5">
      <table className="w-full text-xs">
        <thead className="bg-[#0f1115] text-neutral-400">
          <tr>
            <th scope="col" className="text-left font-semibold px-3 py-2.5 sticky left-0 bg-[#0f1115] min-w-[12rem]">
              <button type="button" onClick={() => clickHeader("etiqueta")} className="inline-flex items-center gap-1 cursor-pointer hover:text-white">
                Campaña <SortIcon k="etiqueta" />
              </button>
            </th>
            {kpis.map((id) => (
              <th key={id} scope="col" className="text-right font-semibold px-3 py-2.5 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => clickHeader(id)}
                  className="inline-flex items-center gap-1 cursor-pointer hover:text-white"
                  title={KPI_BY_ID[id].formula}
                  aria-sort={sort.key === id ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                >
                  {KPI_BY_ID[id].shortLabel ?? KPI_BY_ID[id].label} <SortIcon k={id} />
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {loading ? (
            <tr>
              <td colSpan={kpis.length + 1} className="px-3 py-6">
                <div className="h-4 w-full rounded bg-white/5 animate-pulse" />
              </td>
            </tr>
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={kpis.length + 1} className="px-3 py-6 text-center text-neutral-500">
                Sin campañas con actividad en este periodo.
              </td>
            </tr>
          ) : (
            rows.map((r) => (
              <tr key={r.clave} className="bg-[#15181f] hover:bg-[#1a1e27] transition-colors">
                <th scope="row" className="text-left font-medium text-white px-3 py-2.5 sticky left-0 bg-inherit">
                  <div className="truncate max-w-[18rem]" title={r.etiqueta}>{r.etiqueta}</div>
                  {r.estado && <div className="text-[10px] text-neutral-500 font-normal">{statusLabel(r.estado)}</div>}
                </th>
                {kpis.map((id) => (
                  <td key={id} className="text-right px-3 py-2.5 font-mono text-neutral-200 whitespace-nowrap">
                    <div>{cell(id, r.valores[id])}</div>
                    {showVariation && (
                      <div>
                        <VariationBadge id={id} value={r.variacion?.[id]} compact />
                      </div>
                    )}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
        {!loading && rows.length > 0 && (
          <tfoot className="bg-[#0f1115] border-t border-white/10">
            <tr>
              <th scope="row" className="text-left font-bold text-white px-3 py-2.5 sticky left-0 bg-[#0f1115]">
                Total
              </th>
              {kpis.map((id) => (
                <td key={id} className="text-right px-3 py-2.5 font-mono font-bold text-white whitespace-nowrap">
                  {cell(id, totales[id])}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
