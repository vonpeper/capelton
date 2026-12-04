// src/lib/google-ads/format.ts
// Formato numérico es-MX y exportación CSV (cliente). "Sin dato" para null; nunca 0 inventado.

import { KPI_BY_ID } from "./kpi-catalog";
import type { KpiFormat, KpiId, KpiResponse } from "./types";

export const SIN_DATO = "Sin dato";

const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const int = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 });
const dec2 = new Intl.NumberFormat("es-MX", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const fixed2 = new Intl.NumberFormat("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const compact = new Intl.NumberFormat("es-MX", { notation: "compact", maximumFractionDigits: 1 });

export function formatValue(value: number | null | undefined, format: KpiFormat): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return SIN_DATO;
  switch (format) {
    case "mxn":
      return mxn.format(value);
    case "int":
      return int.format(value);
    case "decimal":
      return dec2.format(value);
    case "percent":
      return `${fixed2.format(value)} %`;
    case "ratio":
      return `${fixed2.format(value)}x`;
  }
}

export function formatKpi(id: KpiId, value: number | null | undefined): string {
  return formatValue(value, KPI_BY_ID[id].format);
}

/** Etiqueta corta para ejes de la gráfica. */
export function formatAxis(value: number, format: KpiFormat): string {
  if (format === "percent") return `${dec2.format(value)}%`;
  if (format === "ratio") return `${dec2.format(value)}x`;
  const abs = Math.abs(value);
  const base = abs >= 10_000 ? compact.format(value) : dec2.format(value);
  return format === "mxn" ? `$${base}` : base;
}

export function formatVariation(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return "—";
  const sign = v > 0 ? "+" : v < 0 ? "−" : "";
  return `${sign}${fixed2.format(Math.abs(v))} %`;
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
}

// ───────────── CSV ─────────────

function csvCell(v: string | number | null | undefined): string {
  if (v === null || v === undefined) return ""; // sin dato => celda vacía
  const raw = typeof v === "number" ? String(Math.round(v * 10_000) / 10_000) : v;
  // Evita inyección de fórmulas en hojas de cálculo (texto que empieza con = + - @).
  const s = typeof v === "string" && /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/**
 * CSV de lo que se está viendo: totales y filas por campaña (y anterior/variación si aplica).
 * Números crudos con punto decimal (compatible con Excel es-MX); celdas vacías = sin dato.
 */
export function buildCsv(
  data: KpiResponse,
  kpis: KpiId[],
  rows: { clave: string; etiqueta: string; estado?: string | null; valores: Partial<Record<KpiId, number | null>>; variacion?: Partial<Record<KpiId, number | null>> }[],
  campaignLabel: string
): string {
  type Cell = string | number | null | undefined;
  const withCompare = Boolean(data.totalesAnterior);
  const header: Cell[] = ["Fila", "Estado", ...kpis.map((id) => KPI_BY_ID[id].label)];
  if (withCompare) header.push(...kpis.map((id) => `${KPI_BY_ID[id].label} · var. %`));

  const lines: Cell[][] = [];
  lines.push(["Periodo", `${data.periodo.inicio} a ${data.periodo.fin}`]);
  if (data.periodoAnterior) lines.push(["Periodo anterior", `${data.periodoAnterior.inicio} a ${data.periodoAnterior.fin}`]);
  lines.push(["Alcance", campaignLabel]);
  lines.push(["Moneda", data.moneda]);
  lines.push(["Consultado", data.consultadoEn]);
  lines.push([]);
  lines.push(header);

  const totalLine: Cell[] = ["Total", "", ...kpis.map((id) => data.totales[id])];
  if (withCompare) totalLine.push(...kpis.map((id) => data.variacion?.[id]));
  lines.push(totalLine);

  for (const r of rows) {
    const line: Cell[] = [r.etiqueta, r.estado ?? "", ...kpis.map((id) => r.valores[id])];
    if (withCompare) line.push(...kpis.map((id) => r.variacion?.[id]));
    lines.push(line);
  }

  return "\uFEFF" + lines.map((l) => l.map(csvCell).join(",")).join("\r\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
