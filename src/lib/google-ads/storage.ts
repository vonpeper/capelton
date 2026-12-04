// src/lib/google-ads/storage.ts
// Persistencia LOCAL (navegador) de preferencias de la sección Google Ads. Sin base de datos.

import { DEFAULT_KPI_SELECTION, DEFAULT_PRESETS, isKpiId, type KpiPreset } from "./kpi-catalog";
import type { KpiId } from "./types";

export const STORAGE_KPIS_KEY = "capelton_gads_kpis";
export const STORAGE_PRESETS_KEY = "capelton_gads_presets";
export const STORAGE_TREND_KEY = "capelton_gads_trend";

function read(key: string): unknown {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* almacenamiento lleno o bloqueado: se ignora */
  }
}

function sanitizeKpis(v: unknown): KpiId[] | null {
  if (!Array.isArray(v)) return null;
  const ids = v.filter((x): x is KpiId => typeof x === "string" && isKpiId(x));
  return [...new Set(ids)];
}

export function loadSelectedKpis(): KpiId[] {
  return sanitizeKpis(read(STORAGE_KPIS_KEY)) ?? [...DEFAULT_KPI_SELECTION];
}

export function saveSelectedKpis(kpis: KpiId[]) {
  write(STORAGE_KPIS_KEY, kpis);
}

/** Presets de fábrica con las ediciones del usuario superpuestas. */
export function loadPresets(): KpiPreset[] {
  const stored = read(STORAGE_PRESETS_KEY);
  const overrides: Record<string, KpiId[]> = {};
  if (stored && typeof stored === "object" && !Array.isArray(stored)) {
    for (const [id, kpis] of Object.entries(stored as Record<string, unknown>)) {
      const clean = sanitizeKpis(kpis);
      if (clean && clean.length) overrides[id] = clean;
    }
  }
  return DEFAULT_PRESETS.map((p) => ({ ...p, kpis: overrides[p.id] ?? [...p.kpis] }));
}

export function savePresetOverride(presetId: string, kpis: KpiId[]) {
  const stored = read(STORAGE_PRESETS_KEY);
  const next: Record<string, KpiId[]> =
    stored && typeof stored === "object" && !Array.isArray(stored) ? { ...(stored as Record<string, KpiId[]>) } : {};
  next[presetId] = kpis;
  write(STORAGE_PRESETS_KEY, next);
}

export function resetPresets() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_PRESETS_KEY);
  } catch {
    /* ignorar */
  }
}

export function loadTrendKpis(): KpiId[] {
  return (sanitizeKpis(read(STORAGE_TREND_KEY)) ?? []).slice(0, 2);
}

export function saveTrendKpis(kpis: KpiId[]) {
  write(STORAGE_TREND_KEY, kpis.slice(0, 2));
}
