import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import scheduleConfig from "@/config/us-meeting-schedule.json";

export interface MeetingAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
}

export interface MeetingBooking {
  bookingId: string;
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

function getNowInCentralParts(): { dateStr: string; minutesSinceMidnight: number } {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: scheduleConfig.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value || "00";
  const dateStr = `${get("year")}-${get("month")}-${get("day")}`;
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));
  return { dateStr, minutesSinceMidnight: hour * 60 + minute };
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

export function getAvailableSchedule(): {
  timeZone: string;
  timeZoneLabel: string;
  slotDurationMinutes: number;
  meetingPlatform: string;
  dates: AvailableDateSlot[];
} {
  const bookings = readAllBookings().filter((b) => b.status === "confirmed");
  const bookedKeys = new Set(bookings.map((b) => `${b.date}__${b.timeCT}`));
  const blockedDates = new Set(scheduleConfig.blockedDates || []);
  const { dateStr: todayCT, minutesSinceMidnight: nowMinutesCT } = getNowInCentralParts();
  const minNoticeMinutes = (scheduleConfig.minNoticeHours || 2) * 60;

  const dates: AvailableDateSlot[] = [];
  const windowDays = scheduleConfig.bookingWindowDays || 14;

  for (let offset = 0; offset <= windowDays; offset++) {
    const candidateDate = addDaysToYmd(todayCT, offset);
    if (blockedDates.has(candidateDate)) continue;

    const weekdayKey = getWeekdayForYmd(candidateDate);
    const daySlots = (scheduleConfig.weeklyAvailability as Record<WeekdayKey, string[]>)[weekdayKey] || [];
    if (daySlots.length === 0) continue;

    const slots = daySlots.map((timeCT) => {
      const [h, m] = timeCT.split(":").map(Number);
      const slotMinutes = h * 60 + m;
      const isPastNotice =
        offset === 0 && slotMinutes < nowMinutesCT + minNoticeMinutes;
      const isBooked = bookedKeys.has(`${candidateDate}__${timeCT}`);

      return {
        timeCT,
        labelCT: formatTimeCT(timeCT),
        available: !isPastNotice && !isBooked,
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
    timeZone: scheduleConfig.timeZone,
    timeZoneLabel: scheduleConfig.timeZoneLabel,
    slotDurationMinutes: scheduleConfig.slotDurationMinutes,
    meetingPlatform: scheduleConfig.meetingPlatform,
    dates,
  };
}

export function isSlotValidAndOpen(
  date: string,
  timeCT: string,
  excludeBookingId?: string
): { valid: boolean; reason?: string } {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(timeCT)) {
    return { valid: false, reason: "Invalid date or time format." };
  }

  const blockedDates = new Set(scheduleConfig.blockedDates || []);
  if (blockedDates.has(date)) {
    return { valid: false, reason: "Selected date is unavailable." };
  }

  const weekdayKey = getWeekdayForYmd(date);
  const allowedSlots =
    (scheduleConfig.weeklyAvailability as Record<WeekdayKey, string[]>)[weekdayKey] || [];
  if (!allowedSlots.includes(timeCT)) {
    return { valid: false, reason: "Selected time slot is outside Central Time commercial hours." };
  }

  const { dateStr: todayCT, minutesSinceMidnight: nowMinutesCT } = getNowInCentralParts();
  if (date < todayCT) {
    return { valid: false, reason: "Cannot book a date in the past." };
  }
  if (date === todayCT) {
    const [h, m] = timeCT.split(":").map(Number);
    if (h * 60 + m < nowMinutesCT + (scheduleConfig.minNoticeHours || 2) * 60) {
      return { valid: false, reason: "Selected time slot requires more advance notice." };
    }
  }

  const bookings = readAllBookings();
  const conflict = bookings.find(
    (b) =>
      b.status === "confirmed" &&
      b.date === date &&
      b.timeCT === timeCT &&
      b.bookingId !== excludeBookingId
  );

  if (conflict) {
    return {
      valid: false,
      reason: "That Central Time slot was just reserved. Please select another available time.",
    };
  }

  return { valid: true };
}

export async function provisionGoogleMeetLink(booking: {
  bookingId: string;
  date: string;
  timeCT: string;
  contactName: string;
  companyName: string;
  businessEmail: string;
  selectedModel: string;
}): Promise<string> {
  const webhookOrCalendar = process.env.GOOGLE_MEET_WEBHOOK_OR_CALENDAR_ID || "";

  // If a webhook URL is configured, invoke it to generate a live Google Meet / Calendar link
  if (webhookOrCalendar.startsWith("http://") || webhookOrCalendar.startsWith("https://")) {
    try {
      const resp = await fetch(webhookOrCalendar, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_meeting",
          timeZone: scheduleConfig.timeZone,
          durationMinutes: scheduleConfig.slotDurationMinutes,
          ...booking,
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        if (typeof data?.meetingLink === "string" && data.meetingLink.startsWith("http")) {
          return data.meetingLink;
        }
      }
    } catch (err) {
      console.error("[CAPELTON US MEET WEBHOOK ERROR]:", err);
    }
  }

  // Deterministic Google Meet room reference fallback (or calendar invite link)
  const chars = "abcdefghjkmnpqrstuvwxyz";
  const seg = (len: number) =>
    Array.from({ length: len }, () => chars[crypto.randomInt(chars.length)]).join("");
  return `${scheduleConfig.defaultMeetingBaseUrl}/${seg(3)}-${seg(4)}-${seg(3)}`;
}

export function createBookingRecord(
  input: Omit<MeetingBooking, "bookingId" | "status" | "timeLabelCT" | "durationMinutes" | "sequence" | "createdAt" | "updatedAt"> & {
    bookingId: string;
  }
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

export function rescheduleBookingRecord(
  bookingId: string,
  businessEmail: string,
  newDate: string,
  newTimeCT: string
): MeetingBooking {
  const bookings = readAllBookings();
  const idx = bookings.findIndex(
    (b) =>
      b.bookingId.toUpperCase() === bookingId.trim().toUpperCase() &&
      b.businessEmail.toLowerCase() === businessEmail.trim().toLowerCase()
  );

  if (idx === -1) {
    throw new Error("NOT_FOUND");
  }
  if (bookings[idx].status === "cancelled") {
    throw new Error("ALREADY_CANCELLED");
  }

  const check = isSlotValidAndOpen(newDate, newTimeCT, bookings[idx].bookingId);
  if (!check.valid) {
    throw new Error(check.reason || "SLOT_CONFLICT");
  }

  const updated: MeetingBooking = {
    ...bookings[idx],
    date: newDate,
    timeCT: newTimeCT,
    timeLabelCT: formatTimeCT(newTimeCT),
    sequence: (bookings[idx].sequence || 0) + 1,
    updatedAt: new Date().toISOString(),
  };

  bookings[idx] = updated;
  writeAllBookings(bookings);
  return updated;
}

export function cancelBookingRecord(bookingId: string, businessEmail: string): MeetingBooking {
  const bookings = readAllBookings();
  const idx = bookings.findIndex(
    (b) =>
      b.bookingId.toUpperCase() === bookingId.trim().toUpperCase() &&
      b.businessEmail.toLowerCase() === businessEmail.trim().toLowerCase()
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
