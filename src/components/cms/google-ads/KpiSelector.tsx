"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronUp, RotateCcw, Save, SlidersHorizontal } from "lucide-react";
import { ALL_KPI_IDS, KPI_CATALOG, KPI_CATEGORIES, type KpiPreset } from "@/lib/google-ads/kpi-catalog";
import type { KpiId } from "@/lib/google-ads/types";

interface Props {
  selected: KpiId[];
  onChange: (next: KpiId[]) => void;
  presets: KpiPreset[];
  onSavePreset: (presetId: string) => void;
  onResetPresets: () => void;
}

/** Mantiene el orden del catálogo para que tarjetas y columnas sean estables. */
export function orderByCatalog(ids: KpiId[]): KpiId[] {
  const set = new Set(ids);
  return ALL_KPI_IDS.filter((id) => set.has(id));
}

function sameSet(a: KpiId[], b: KpiId[]) {
  return a.length === b.length && a.every((x) => b.includes(x));
}

export default function KpiSelector({ selected, onChange, presets, onSavePreset, onResetPresets }: Props) {
  const [open, setOpen] = useState(false);
  const [presetToSave, setPresetToSave] = useState<string>(presets[0]?.id ?? "");

  const toggle = (id: KpiId) => {
    const next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
    onChange(orderByCatalog(next));
  };

  const toggleCategory = (ids: KpiId[]) => {
    const allOn = ids.every((id) => selected.includes(id));
    const next = allOn ? selected.filter((x) => !ids.includes(x)) : [...new Set([...selected, ...ids])];
    onChange(orderByCatalog(next));
  };

  return (
    <div className="bg-[#15181f] rounded-2xl border border-white/5 shadow-lg">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mr-1">Presets</span>
          {presets.map((p) => {
            const active = sameSet(orderByCatalog(p.kpis), selected);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onChange(orderByCatalog(p.kpis))}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? "bg-purple-500/20 text-purple-200 border-purple-500/40"
                    : "bg-white/5 text-neutral-300 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
                title={p.kpis.length + " KPIs"}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-medium transition-colors cursor-pointer self-start lg:self-auto"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-capelton-green" />
          Elegir KPIs ({selected.length})
          {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {KPI_CATEGORIES.map((cat) => {
              const items = KPI_CATALOG.filter((k) => k.category === cat.id);
              const ids = items.map((k) => k.id);
              const allOn = ids.every((id) => selected.includes(id));
              return (
                <fieldset key={cat.id} className="p-3 rounded-xl bg-[#0f1115] border border-white/5 space-y-2">
                  <legend className="sr-only">{cat.label}</legend>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-300">{cat.label}</span>
                    <button
                      type="button"
                      onClick={() => toggleCategory(ids)}
                      className="text-[10px] text-neutral-400 hover:text-capelton-green cursor-pointer"
                    >
                      {allOn ? "Quitar todos" : "Todos"}
                    </button>
                  </div>
                  {items.map((k) => {
                    const checked = selected.includes(k.id);
                    return (
                      <label
                        key={k.id}
                        className="flex items-start gap-2 text-xs text-neutral-300 cursor-pointer hover:text-white"
                        title={k.formula}
                      >
                        <span
                          className={`mt-0.5 w-3.5 h-3.5 rounded flex items-center justify-center border shrink-0 ${
                            checked ? "bg-capelton-green border-capelton-green" : "border-white/20 bg-black/30"
                          }`}
                        >
                          {checked && <Check className="w-2.5 h-2.5 text-black" />}
                        </span>
                        <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggle(k.id)} />
                        <span>{k.label}</span>
                      </label>
                    );
                  })}
                </fieldset>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/5 text-xs">
            <span className="text-neutral-400">Guardar selección actual en el preset</span>
            <select
              value={presetToSave}
              onChange={(e) => setPresetToSave(e.target.value)}
              className="bg-[#0f1115] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-capelton-green"
            >
              {presets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={!selected.length}
              onClick={() => onSavePreset(presetToSave)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-capelton-green hover:bg-emerald-400 text-black font-bold transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Save className="w-3.5 h-3.5" />
              Guardar
            </button>
            <button
              type="button"
              onClick={onResetPresets}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar presets
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
