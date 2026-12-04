"use client";

import React from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import {
  addDays,
  formatPeriodLabel,
  lastNDays,
  monthRange,
} from "@/lib/google-ads/dates";
import type { Periodo } from "@/lib/google-ads/types";

export type PeriodMode = "week" | "month" | "last7" | "last30" | "custom";

export interface PeriodSelection {
  mode: PeriodMode;
  /** Lunes de la semana elegida (modo week). */
  weekStart: string;
  /** "YYYY-MM" (modo month). */
  month: string;
  customStart: string;
  customEnd: string;
}

/** Convierte la selección de UI en un periodo concreto (nunca con fechas futuras). */
export function resolvePeriod(sel: PeriodSelection, today: string): Periodo {
  switch (sel.mode) {
    case "week": {
      const fin = addDays(sel.weekStart, 6);
      return { inicio: sel.weekStart, fin: fin > today ? today : fin };
    }
    case "month":
      return monthRange(sel.month, today);
    case "last7":
      return lastNDays(7, today);
    case "last30":
      return lastNDays(30, today);
    case "custom":
      return { inicio: sel.customStart, fin: sel.customEnd };
  }
}

const MODES: { id: PeriodMode; label: string }[] = [
  { id: "week", label: "Semana" },
  { id: "month", label: "Mes" },
  { id: "last7", label: "Últimos 7 días" },
  { id: "last30", label: "Últimos 30 días" },
  { id: "custom", label: "Personalizado" },
];

const inputCls =
  "bg-[#0f1115] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-capelton-green [color-scheme:dark]";

interface Props {
  value: PeriodSelection;
  onChange: (next: PeriodSelection) => void;
  today: string;
  periodo: Periodo;
  customError: string | null;
}

export default function PeriodPicker({ value, onChange, today, periodo, customError }: Props) {
  const set = (patch: Partial<PeriodSelection>) => onChange({ ...value, ...patch });
  const nextWeekDisabled = addDays(value.weekStart, 7) > today;
  const currentMonth = today.slice(0, 7);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => set({ mode: m.id })}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              value.mode === m.id
                ? "bg-capelton-green/15 text-white border-capelton-green/30"
                : "bg-white/5 text-neutral-400 border-white/10 hover:text-white hover:bg-white/10"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        {value.mode === "week" && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => set({ weekStart: addDays(value.weekStart, -7) })}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 cursor-pointer"
              title="Semana anterior"
              aria-label="Semana anterior"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="px-3 py-1.5 rounded-lg bg-[#0f1115] border border-white/10 text-white font-medium min-w-[11rem] text-center">
              Lun–Dom · {formatPeriodLabel({ inicio: value.weekStart, fin: addDays(value.weekStart, 6) })}
            </span>
            <button
              type="button"
              onClick={() => set({ weekStart: addDays(value.weekStart, 7) })}
              disabled={nextWeekDisabled}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              title="Semana siguiente"
              aria-label="Semana siguiente"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {value.mode === "month" && (
          <input
            type="month"
            value={value.month}
            max={currentMonth}
            onChange={(e) => e.target.value && set({ month: e.target.value })}
            className={inputCls}
            aria-label="Mes"
          />
        )}

        {value.mode === "custom" && (
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="date"
              value={value.customStart}
              max={today}
              onChange={(e) => e.target.value && set({ customStart: e.target.value })}
              className={inputCls}
              aria-label="Fecha de inicio"
            />
            <span className="text-neutral-500">a</span>
            <input
              type="date"
              value={value.customEnd}
              max={today}
              onChange={(e) => e.target.value && set({ customEnd: e.target.value })}
              className={inputCls}
              aria-label="Fecha de fin"
            />
          </div>
        )}

        <span className="inline-flex items-center gap-1.5 text-neutral-400">
          <CalendarDays className="w-3.5 h-3.5 text-capelton-green" />
          {formatPeriodLabel(periodo)}
        </span>
      </div>

      {customError && <p className="text-[11px] text-rose-400">{customError}</p>}
    </div>
  );
}
