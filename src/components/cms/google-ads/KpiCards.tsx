"use client";

import React from "react";
import { ArrowDownRight, ArrowUpRight, Info, Minus } from "lucide-react";
import { KPI_BY_ID } from "@/lib/google-ads/kpi-catalog";
import { formatKpi, formatVariation, SIN_DATO } from "@/lib/google-ads/format";
import type { KpiId, KpiValues } from "@/lib/google-ads/types";

export function VariationBadge({ id, value, compact = false }: { id: KpiId; value: number | null | undefined; compact?: boolean }) {
  if (value === null || value === undefined) {
    return (
      <span className={`inline-flex items-center gap-1 text-neutral-500 ${compact ? "text-[10px]" : "text-[11px]"}`}>
        <Minus className="w-3 h-3" />
        {compact ? "—" : "Sin comparación"}
      </span>
    );
  }
  const better = KPI_BY_ID[id].higherIsBetter;
  const up = value > 0;
  const flat = value === 0;
  const good = better === null || flat ? null : better ? up : !up;
  const color = good === null ? "text-neutral-300" : good ? "text-emerald-400" : "text-rose-400";
  const Icon = flat ? Minus : up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={`inline-flex items-center gap-0.5 font-mono font-semibold ${color} ${compact ? "text-[10px]" : "text-[11px]"}`}>
      <Icon className="w-3 h-3" />
      {formatVariation(value)}
    </span>
  );
}

interface Props {
  kpis: KpiId[];
  totales: KpiValues;
  totalesAnterior: KpiValues | null;
  variacion: KpiValues | null;
  loading: boolean;
  metodoCuota: string | null;
}

export default function KpiCards({ kpis, totales, totalesAnterior, variacion, loading, metodoCuota }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {kpis.map((id) => {
        const def = KPI_BY_ID[id];
        const value = totales[id];
        const isNull = value === null || value === undefined;
        return (
          <div
            key={id}
            className="bg-[#15181f] rounded-2xl p-4 border border-white/5 hover:border-purple-500/30 transition-all shadow-lg space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 truncate" title={def.label}>
                {def.label}
              </span>
              <span title={def.aggregation === "weighted" && metodoCuota ? metodoCuota : def.formula}>
                <Info className="w-3.5 h-3.5 text-neutral-600 hover:text-neutral-300 shrink-0" />
              </span>
            </div>
            {loading ? (
              <div className="h-7 w-28 rounded-lg bg-white/5 animate-pulse" />
            ) : (
              <div className={`text-2xl font-bold tracking-tight ${isNull ? "text-neutral-500 text-lg" : "text-white"}`}>
                {isNull ? SIN_DATO : formatKpi(id, value)}
              </div>
            )}
            {totalesAnterior && !loading && (
              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/5">
                <VariationBadge id={id} value={variacion?.[id]} />
                <span className="text-neutral-500 truncate" title="Periodo anterior">
                  Ant.: {formatKpi(id, totalesAnterior[id])}
                </span>
              </div>
            )}
            {def.aggregation === "weighted" && !loading && (
              <p className="text-[10px] text-neutral-500">Ponderada por impresiones elegibles</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
