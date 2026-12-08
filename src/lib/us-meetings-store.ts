import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import scheduleConfig from "@/config/us-meeting-schedule.json";
import {
  BusyInterval,
  centralLocalToUtcDate,
  queryGoogleCalendarFreeBusy,
} from "@/lib/google-calendar";

export interface MeetingAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
}

export interface MeetingBooking {
  referenceId: string; // Unified CAP-US-YYYYMM-XXXX project reference
  bookingId: string; // Alias of referenceId for backward compatibility
  manageToken: string; // Secure token for self-service cancel / reschedule links
  calendarEventId?: string | null;
  calendarMode: "google_calendar" | "webhook" | "simulation";
  status: "confirmed" | "cancelled";
  date: string; // YYYY-MM-DD (Central Time)
  timeCT: string; // HH:mm (24h Central Time)
  timeLabelCT: string; // e.g. 10:00 AM CT
  durationMinutes: number;
  meetingLink: string;
  contactName: string;
  companyName: string;
  businessEmail: string;
  phone?: string;
  jobSiteZip: string;
  selectedModel: string;
  notes?: string;
  attribution?: MeetingAttribution;
  sequence: number;
  createdAt: string;
  updatedAt: string;
}

export interface AvailableDateSlot {
  date: string;
  weekdayLabel: string;
  dateLabel: string;
  slots: {
    timeCT: string;
    labelCT: string;
    available: boolean;
    blockedReason?: "grace_window" | "booked" | "calendar_busy";
  }[];
}

type WeekdayKey =
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday";

const WEEKDAY_KEYS: WeekdayKey[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

/**
 * Generates a unique project reference number: CAP-US-YYYYMM-XXXX
 */
export function generateProjectReferenceId(): string {
  const ym = new Date().toISOString().slice(0, 7).replace("-", "");
  const suffix = crypto.randomInt(1000, 10000);
  return `CAP-US-${ym}-${suffix}`;
}

export function generateManageToken(): string {
  return crypto.randomBytes(24).toString("hex");
}

export function getMinNoticeMinutes(): number {
  return (
    (scheduleConfig as { minNoticeMinutes?: number }).minNoticeMinutes ??
    (scheduleConfig.minNoticeHours || 1) * 60
  );
}

function getStorePath(): string {
  return process.env.MEETINGS_STORE_PATH || "/tmp/capelton-us-meetings.json";
}

function readAllBookings(): MeetingBooking[] {
  const storePath = getStorePath();
  try {
    if (!fs.existsSync(storePath)) return [];
    const raw = fs.readFileSync(storePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAllBookings(bookings: MeetingBooking[]): void {
  const storePath = getStorePath();
  const dir = path.dirname(storePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpPath = `${storePath}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(bookings, null, 2), "utf8");
  fs.renameSync(tmpPath, storePath);
}

export function formatTimeCT(time24: string): string {
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix} CT`;
}

function getCentralDateString(now: Date): string {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: scheduleConfig.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = fmt.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value || "00";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function addDaysToYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days, 12, 0, 0));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

function getWeekdayForYmd(ymd: string): WeekdayKey {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return WEEKDAY_KEYS[dt.getUTCDay()];
}

function formatDateLabel(ymd: string): { weekdayLabel: string; dateLabel: string } {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const weekdayLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "UTC",
  }).format(dt);
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(dt);
  return { weekdayLabel, dateLabel };
}

function overlapsBusy(
  slotStartMs: number,
  slotEndMs: number,
  busyIntervals: BusyInterval[]
): boolean {
  return busyIntervals.some((interval) => {
    const busyStart = Date.parse(interval.start);
    const busyEnd = Date.parse(interval.end);
    return Number.isFinite(busyStart) && Number.isFinite(busyEnd) && slotStartMs < busyEnd && slotEndMs > busyStart;
  });
}

/**
 * Computes real Central Time availability combining:
 * 1) Configurable windows in src/config/us-meeting-schedule.json
 * 2) Strict 60-minute grace window (now + 60 min) so Paulina never gets unscheduled last-minute calls
 * 3) Local anti-double-booking store
 * 4) Live Google Calendar FreeBusy API (`CAPELTON US | Sales & Meetings`) when configured
 */
export async function getAvailableSchedule(referenceNow?: Date): Promise<{
  calendarName: string;
  hostName: string;
  timeZone: string;
  timeZoneLabel: string;
  slotDurationMinutes: number;
  minNoticeMinutes: number;
  meetingPlatform: string;
  calendarMode: "google_calendar" | "simulation";
  dates: AvailableDateSlot[];
}> {
  const now = referenceNow || new Date();
  const minNoticeMinutes = getMinNoticeMinutes();
  const graceCutoffMs = now.getTime() + minNoticeMinutes * 60 * 1000;
  const durationMs = (scheduleConfig.slotDurationMinutes || 30) * 60 * 1000;
  const windowDays = scheduleConfig.bookingWindowDays || 14;

  const todayCT = getCentralDateString(now);
  const endDateCT = addDaysToYmd(todayCT, windowDays + 1);

  const freeBusyResult = await queryGoogleCalendarFreeBusy(
    now.toISOString(),
    centralLocalToUtcDate(endDateCT, "23:59").toISOString()
  );

  const bookings = readAllBookings().filter((b) => b.status === "confirmed");
  const bookedKeys = new Set(bookings.map((b) => `${b.date}__${b.timeCT}`));
  const blockedDates = new Set(scheduleConfig.blockedDates || []);

  const dates: AvailableDateSlot[] = [];

  for (let offset = 0; offset <= windowDays; offset++) {
    const candidateDate = addDaysToYmd(todayCT, offset);
    if (blockedDates.has(candidateDate)) continue;

    const weekdayKey = getWeekdayForYmd(candidateDate);
    const daySlots =
      (scheduleConfig.weeklyAvailability as Record<WeekdayKey, string[]>)[weekdayKey] || [];
    if (daySlots.length === 0) continue;

    const slots = daySlots.map((timeCT) => {
      const slotStartMs = centralLocalToUtcDate(candidateDate, timeCT).getTime();
      const slotEndMs = slotStartMs + durationMs;

      if (slotStartMs < graceCutoffMs) {
        return {
          timeCT,
          labelCT: formatTimeCT(timeCT),
          available: false,
          blockedReason: "grace_window" as const,
        };
      }

      if (bookedKeys.has(`${candidateDate}__${timeCT}`)) {
        return {
          timeCT,
          labelCT: formatTimeCT(timeCT),
          available: false,
          blockedReason: "booked" as const,
        };
      }

      if (overlapsBusy(slotStartMs, slotEndMs, freeBusyResult.busy)) {
        return {
          timeCT,
          labelCT: formatTimeCT(timeCT),
          available: false,
          blockedReason: "calendar_busy" as const,
        };
      }

      return {
        timeCT,
        labelCT: formatTimeCT(timeCT),
        available: true,
      };
    });

    if (slots.some((s) => s.available)) {
      const { weekdayLabel, dateLabel } = formatDateLabel(candidateDate);
      dates.push({
        date: candidateDate,
        weekdayLabel,
        dateLabel,
        slots,
      });
    }
  }

  return {
    calendarName: scheduleConfig.calendarName || "CAPELTON US | Sales & Meetings",
    hostName: scheduleConfig.hostName || "Paulina",
    timeZone: scheduleConfig.timeZone,
    timeZoneLabel: scheduleConfig.timeZoneLabel,
    slotDurationMinutes: scheduleConfig.slotDurationMinutes,
    minNoticeMinutes,
    meetingPlatform: scheduleConfig.meetingPlatform,
    calendarMode: freeBusyResult.mode,
    dates,
  };
}

/**
 * Validates that a Central Time slot respects:
 * - Schedule windows & blocked dates
 * - Strict 60-minute grace window (now + 60 min)
 * - No local duplicate booking
 * - No Google Calendar FreeBusy overlap
 */
export async function isSlotValidAndOpen(
  date: string,
  timeCT: string,
  excludeReferenceId?: string,
  referenceNow?: Date
): Promise<{ valid: boolean; reason?: string; code?: string }> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(timeCT)) {
    return { valid: false, reason: "Invalid date or time format.", code: "INVALID_FORMAT" };
  }

  const blockedDates = new Set(scheduleConfig.blockedDates || []);
  if (blockedDates.has(date)) {
    return { valid: false, reason: "Selected date is unavailable.", code: "BLOCKED_DATE" };
  }

  const weekdayKey = getWeekdayForYmd(date);
  const allowedSlots =
    (scheduleConfig.weeklyAvailability as Record<WeekdayKey, string[]>)[weekdayKey] || [];
  if (!allowedSlots.includes(timeCT)) {
    return {
      valid: false,
      reason: "Selected time slot is outside Central Time commercial hours.",
      code: "OUTSIDE_HOURS",
    };
  }

  const now = referenceNow || new Date();
  const minNoticeMinutes = getMinNoticeMinutes();
  const slotStartMs = centralLocalToUtcDate(date, timeCT).getTime();
  const graceCutoffMs = now.getTime() + minNoticeMinutes * 60 * 1000;

  if (slotStartMs < graceCutoffMs) {
    return {
      valid: false,
      reason: `Meetings must be scheduled at least ${minNoticeMinutes} minutes in advance so our specialist can prepare for your project.`,
      code: "GRACE_WINDOW",
    };
  }

  const bookings = readAllBookings();
  const conflict = bookings.find(
    (b) =>
      b.status === "confirmed" &&
      b.date === date &&
      b.timeCT === timeCT &&
      b.referenceId !== excludeReferenceId &&
      b.bookingId !== excludeReferenceId
  );

  if (conflict) {
    return {
      valid: false,
      reason: "That Central Time slot was just reserved. Please select another available time.",
      code: "SLOT_CONFLICT",
    };
  }

  const durationMs = (scheduleConfig.slotDurationMinutes || 30) * 60 * 1000;
  const freeBusy = await queryGoogleCalendarFreeBusy(
    new Date(slotStartMs).toISOString(),
    new Date(slotStartMs + durationMs).toISOString()
  );

  if (overlapsBusy(slotStartMs, slotStartMs + durationMs, freeBusy.busy)) {
    return {
      valid: false,
      reason: "That Central Time slot is occupied on our sales calendar. Please select another time.",
      code: "CALENDAR_BUSY",
    };
  }

  return { valid: true };
}

export function createBookingRecord(
  input: Omit<
    MeetingBooking,
    "status" | "timeLabelCT" | "durationMinutes" | "sequence" | "createdAt" | "updatedAt"
  >
): MeetingBooking {
  const bookings = readAllBookings();
  const conflict = bookings.find(
    (b) => b.status === "confirmed" && b.date === input.date && b.timeCT === input.timeCT
  );
  if (conflict) {
    throw new Error("SLOT_CONFLICT");
  }

  const nowIso = new Date().toISOString();
  const record: MeetingBooking = {
    ...input,
    status: "confirmed",
    timeLabelCT: formatTimeCT(input.timeCT),
    durationMinutes: scheduleConfig.slotDurationMinutes,
    sequence: 0,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  bookings.push(record);
  writeAllBookings(bookings);
  return record;
}

function findMatchingBookingIndex(
  bookings: MeetingBooking[],
  referenceId: string,
  businessEmail?: string,
  manageToken?: string
): number {
  const normalizedRef = referenceId.trim().toUpperCase();
  return bookings.findIndex((b) => {
    const idMatches =
      (b.referenceId || b.bookingId).toUpperCase() === normalizedRef ||
      b.bookingId.toUpperCase() === normalizedRef;
    if (!idMatches) return false;

    if (manageToken && b.manageToken && manageToken.trim() === b.manageToken) {
      return true;
    }
    if (businessEmail && b.businessEmail.toLowerCase() === businessEmail.trim().toLowerCase()) {
      return true;
    }
    return false;
  });
}

export async function rescheduleBookingRecord(params: {
  referenceId: string;
  businessEmail?: string;
  manageToken?: string;
  newDate: string;
  newTimeCT: string;
}): Promise<MeetingBooking> {
  const bookings = readAllBookings();
  const idx = findMatchingBookingIndex(
    bookings,
    params.referenceId,
    params.businessEmail,
    params.manageToken
  );

  if (idx === -1) {
    throw new Error("NOT_FOUND");
  }
  if (bookings[idx].status === "cancelled") {
    throw new Error("ALREADY_CANCELLED");
  }

  const check = await isSlotValidAndOpen(
    params.newDate,
    params.newTimeCT,
    bookings[idx].referenceId || bookings[idx].bookingId
  );
  if (!check.valid) {
    throw new Error(check.reason || "SLOT_CONFLICT");
  }

  const updated: MeetingBooking = {
    ...bookings[idx],
    date: params.newDate,
    timeCT: params.newTimeCT,
    timeLabelCT: formatTimeCT(params.newTimeCT),
    sequence: (bookings[idx].sequence || 0) + 1,
    updatedAt: new Date().toISOString(),
  };

  bookings[idx] = updated;
  writeAllBookings(bookings);
  return updated;
}

export function cancelBookingRecord(params: {
  referenceId: string;
  businessEmail?: string;
  manageToken?: string;
}): MeetingBooking {
  const bookings = readAllBookings();
  const idx = findMatchingBookingIndex(
    bookings,
    params.referenceId,
    params.businessEmail,
    params.manageToken
  );

  if (idx === -1) {
    throw new Error("NOT_FOUND");
  }

  const cancelled: MeetingBooking = {
    ...bookings[idx],
    status: "cancelled",
    sequence: (bookings[idx].sequence || 0) + 1,
    updatedAt: new Date().toISOString(),
  };

  bookings[idx] = cancelled;
  writeAllBookings(bookings);
  return cancelled;
}
