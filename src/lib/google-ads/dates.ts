// src/lib/google-ads/dates.ts
// Utilidades de fechas (cliente + servidor). Todas las fechas son strings "YYYY-MM-DD"
// interpretadas como días calendario (sin hora), operadas en UTC para evitar saltos de DST.

import type { Periodo } from "./types";

export const DEFAULT_TIME_ZONE = "America/Mexico_City";
/** Días recientes cuyo dato puede cambiar por retraso de atribución. */
export const ATTRIBUTION_LAG_DAYS = 3;
/** Rango máximo permitido por consulta (protege la cuota de la API). */
export const MAX_RANGE_DAYS = 400;

const ISO_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || !ISO_RE.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

function toUtc(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

function fromUtc(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number): string {
  const d = toUtc(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return fromUtc(d);
}

/** Días inclusivos entre dos fechas. */
export function daysInclusive(start: string, end: string): number {
  return Math.round((toUtc(end).getTime() - toUtc(start).getTime()) / 86_400_000) + 1;
}

/** "Hoy" en la zona horaria indicada (la de la cuenta de Google Ads). */
export function todayInTimeZone(timeZone: string = DEFAULT_TIME_ZONE): string {
  try {
    // en-CA formatea como YYYY-MM-DD
    return new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: DEFAULT_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  }
}

/** Lunes de la semana (lunes–domingo) que contiene la fecha. */
export function mondayOf(iso: string): string {
  const dow = toUtc(iso).getUTCDay(); // 0 = domingo
  const offset = dow === 0 ? 6 : dow - 1;
  return addDays(iso, -offset);
}

/** Semana lunes–domingo que contiene la fecha. */
export function weekContaining(iso: string): Periodo {
  const inicio = mondayOf(iso);
  return { inicio, fin: addDays(inicio, 6) };
}

/** Última semana COMPLETA (lunes–domingo) anterior a hoy. */
export function lastCompleteWeek(today: string): Periodo {
  const currentMonday = mondayOf(today);
  const inicio = addDays(currentMonday, -7);
  return { inicio, fin: addDays(inicio, 6) };
}

/** Mes calendario "YYYY-MM" (fin recortado a hoy si es el mes en curso). */
export function monthRange(yyyyMm: string, today: string): Periodo {
  const [y, m] = yyyyMm.split("-").map(Number);
  const inicio = `${y}-${String(m).padStart(2, "0")}-01`;
  const last = new Date(Date.UTC(y, m, 0)); // día 0 del mes siguiente = último día del mes
  const fin = fromUtc(last);
  return { inicio, fin: fin > today ? today : fin };
}

/** Últimos N días completos (excluye hoy, como Google Ads). */
export function lastNDays(n: number, today: string): Periodo {
  return { inicio: addDays(today, -n), fin: addDays(today, -1) };
}

/** Periodo inmediatamente anterior de la misma duración. */
export function previousPeriod(p: Periodo): Periodo {
  const len = daysInclusive(p.inicio, p.fin);
  return { inicio: addDays(p.inicio, -len), fin: addDays(p.inicio, -1) };
}

/** Lista de días del periodo (inclusive). */
export function eachDay(p: Periodo): string[] {
  const out: string[] = [];
  for (let d = p.inicio; d <= p.fin; d = addDays(d, 1)) out.push(d);
  return out;
}

/** true si el periodo incluye hoy o alguno de los últimos ATTRIBUTION_LAG_DAYS días. */
export function includesAttributionLag(p: Periodo, today: string): boolean {
  return p.fin >= addDays(today, -ATTRIBUTION_LAG_DAYS);
}

export type DateValidation = { ok: true; periodo: Periodo } | { ok: false; error: string };

/** Valida formato, orden, que no sean futuras y el rango máximo. */
export function validatePeriod(start: unknown, end: unknown, today: string): DateValidation {
  if (!isValidIsoDate(start) || !isValidIsoDate(end)) {
    return { ok: false, error: "Las fechas deben tener formato AAAA-MM-DD y ser válidas." };
  }
  if (start > end) {
    return { ok: false, error: "La fecha de inicio no puede ser posterior a la fecha de fin." };
  }
  if (end > today) {
    return { ok: false, error: `El periodo no puede incluir fechas futuras (hoy es ${today} en la zona horaria de la cuenta).` };
  }
  if (daysInclusive(start, end) > MAX_RANGE_DAYS) {
    return { ok: false, error: `El rango máximo por consulta es de ${MAX_RANGE_DAYS} días.` };
  }
  return { ok: true, periodo: { inicio: start, fin: end } };
}

const MONTHS_SHORT = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** "16 – 22 nov 2026" / "28 oct – 3 nov 2026" / "1 dic 2025 – 5 ene 2026" */
export function formatPeriodLabel(p: Periodo): string {
  const [ys, ms, ds] = p.inicio.split("-").map(Number);
  const [ye, me, de] = p.fin.split("-").map(Number);
  if (p.inicio === p.fin) return `${ds} ${MONTHS_SHORT[ms - 1]} ${ys}`;
  if (ys === ye && ms === me) return `${ds} – ${de} ${MONTHS_SHORT[me - 1]} ${ye}`;
  if (ys === ye) return `${ds} ${MONTHS_SHORT[ms - 1]} – ${de} ${MONTHS_SHORT[me - 1]} ${ye}`;
  return `${ds} ${MONTHS_SHORT[ms - 1]} ${ys} – ${de} ${MONTHS_SHORT[me - 1]} ${ye}`;
}

/** "22/11" */
export function formatDayShort(iso: string): string {
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
}
