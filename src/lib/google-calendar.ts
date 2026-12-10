import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import scheduleConfig from "@/config/us-meeting-schedule.json";

export interface BusyInterval {
  start: string; // ISO-8601 UTC
  end: string; // ISO-8601 UTC
}

export interface CalendarCreateInput {
  referenceId: string;
  date: string; // YYYY-MM-DD in America/Chicago
  timeCT: string; // HH:mm in America/Chicago
  durationMinutes: number;
  contactName: string;
  companyName: string;
  businessEmail: string;
  jobSiteZip: string;
  selectedModel: string;
  notes?: string;
}

export interface CalendarEventResult {
  mode: "google_calendar" | "webhook" | "simulation";
  calendarEventId: string | null;
  meetingLink: string;
  calendarId: string;
}

export interface UsTeamRouting {
  salesEmail: string;
  paulinaEmail: string;
  marcosEmail: string;
  andrewEmail: string;
  financeEmail: string;
  productionEmail: string;
  designEmail: string;
  calendarIdSales: string;
  calendarIdDesign: string;
  calendarIdVisits: string;
  calendarName: string;
}

export function getUsTeamRouting(): UsTeamRouting {
  return {
    salesEmail: process.env.SALES_EMAIL || process.env.SMTP_USER || "sales@capelton.us",
    paulinaEmail: process.env.PAULINA_EMAIL || scheduleConfig.hostEmail || "paulina@capelton.us",
    marcosEmail: process.env.MARCOS_EMAIL || "marcos@capelton.us",
    andrewEmail: process.env.ANDREW_EMAIL || "andrew@capelton.us",
    financeEmail: process.env.FINANCE_EMAIL || "finance@capelton.us",
    productionEmail: process.env.PRODUCTION_EMAIL || "production@capelton.us",
    designEmail: process.env.DESIGN_EMAIL || "design@capelton.us",
    calendarIdSales:
      process.env.GOOGLE_CALENDAR_ID_SALES ||
      (process.env.GOOGLE_MEET_WEBHOOK_OR_CALENDAR_ID &&
      !process.env.GOOGLE_MEET_WEBHOOK_OR_CALENDAR_ID.startsWith("http")
        ? process.env.GOOGLE_MEET_WEBHOOK_OR_CALENDAR_ID
        : ""),
    calendarIdDesign: process.env.GOOGLE_CALENDAR_ID_DESIGN || "",
    calendarIdVisits: process.env.GOOGLE_CALENDAR_ID_VISITS || "",
    calendarName: scheduleConfig.calendarName || "CAPELTON US | Sales & Meetings",
  };
}

function appendCalendarSimLog(entry: Record<string, unknown>): void {
  const candidates = [
    process.env.CALENDAR_SIM_LOG_PATH || path.join(process.cwd(), "data", "us-calendar-sim.jsonl"),
    "/tmp/capelton-us-calendar-sim.jsonl",
  ];
  const line = `${JSON.stringify({ timestamp: new Date().toISOString(), ...entry })}\n`;
  for (const filePath of candidates) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.appendFileSync(filePath, line, "utf-8");
      return;
    } catch {
      // Try next writable fallback path
    }
  }
}

function base64UrlEncode(input: Buffer | string): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : input;
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * Converts a Central Time (America/Chicago) YYYY-MM-DD + HH:mm local date/time
 * into an exact UTC Date accounting for CST (-06:00) / CDT (-05:00) transitions.
 */
export function centralLocalToUtcDate(dateYmd: string, timeHHmm: string): Date {
  const [y, m, d] = dateYmd.split("-").map(Number);
  const [hh, mm] = timeHHmm.split(":").map(Number);

  // Initial UTC guess assuming CST (-06:00)
  const guessUtcMs = Date.UTC(y, m - 1, d, hh + 6, mm, 0);
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: scheduleConfig.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = fmt.formatToParts(new Date(guessUtcMs));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value || "0");
  const renderedAsUtc = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour") % 24,
    get("minute"),
    0
  );
  const desiredAsUtc = Date.UTC(y, m - 1, d, hh, mm, 0);
  const deltaMs = desiredAsUtc - renderedAsUtc;

  return new Date(guessUtcMs + deltaMs);
}

/**
 * Obtains a Google OAuth2 access token using either:
 * 1) GOOGLE_SERVICE_ACCOUNT_JSON (RS256 JWT assertion with optional Domain-Wide Delegation)
 * 2) GOOGLE_OAUTH_CLIENT_ID + GOOGLE_OAUTH_CLIENT_SECRET + GOOGLE_OAUTH_REFRESH_TOKEN
 * Returns null cleanly if credentials are not yet provisioned.
 */
async function getGoogleAccessToken(): Promise<string | null> {
  const saRaw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  if (saRaw) {
    try {
      const parsed = JSON.parse(saRaw) as {
        client_email?: string;
        private_key?: string;
        token_uri?: string;
      };
      if (parsed.client_email && parsed.private_key) {
        const nowSec = Math.floor(Date.now() / 1000);
        const tokenUri = parsed.token_uri || "https://oauth2.googleapis.com/token";
        const impersonate = process.env.GOOGLE_CALENDAR_IMPERSONATE_EMAIL?.trim();

        const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
        const claims: Record<string, string | number> = {
          iss: parsed.client_email,
          scope: "https://www.googleapis.com/auth/calendar",
          aud: tokenUri,
          iat: nowSec,
          exp: nowSec + 3600,
        };
        if (impersonate) {
          claims.sub = impersonate;
        }

        const unsigned = `${header}.${base64UrlEncode(JSON.stringify(claims))}`;
        const signer = crypto.createSign("RSA-SHA256");
        signer.update(unsigned);
        signer.end();
        const sig = base64UrlEncode(signer.sign(parsed.private_key));
        const assertion = `${unsigned}.${sig}`;

        const resp = await fetch(tokenUri, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion,
          }),
        });

        if (resp.ok) {
          const data = (await resp.json()) as { access_token?: string };
          if (data.access_token) return data.access_token;
        } else {
          console.error("[GOOGLE CALENDAR SA TOKEN ERROR]:", resp.status, await resp.text());
        }
      }
    } catch (err) {
      console.error("[GOOGLE CALENDAR SA PARSE ERROR]:", err);
    }
  }

  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim();
  const refreshToken = process.env.GOOGLE_OAUTH_REFRESH_TOKEN?.trim();

  if (clientId && clientSecret && refreshToken) {
    try {
      const resp = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          refresh_token: refreshToken,
          grant_type: "refresh_token",
        }),
      });
      if (resp.ok) {
        const data = (await resp.json()) as { access_token?: string };
        if (data.access_token) return data.access_token;
      } else {
        console.error("[GOOGLE CALENDAR OAUTH ERROR]:", resp.status, await resp.text());
      }
    } catch (err) {
      console.error("[GOOGLE CALENDAR OAUTH FETCH ERROR]:", err);
    }
  }

  return null;
}

export function isGoogleCalendarConfigured(): boolean {
  const routing = getUsTeamRouting();
  const hasCreds = Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim() ||
      (process.env.GOOGLE_OAUTH_CLIENT_ID?.trim() &&
        process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim() &&
        process.env.GOOGLE_OAUTH_REFRESH_TOKEN?.trim())
  );
  return hasCreds && Boolean(routing.calendarIdSales);
}

/**
 * Queries Google Calendar FreeBusy API for `CAPELTON US | Sales & Meetings`.
 * Returns an empty array cleanly if credentials are not configured yet (simulation fallback).
 */
export async function queryGoogleCalendarFreeBusy(
  timeMinIso: string,
  timeMaxIso: string
): Promise<{ mode: "google_calendar" | "simulation"; busy: BusyInterval[] }> {
  const routing = getUsTeamRouting();
  if (!routing.calendarIdSales) {
    return { mode: "simulation", busy: [] };
  }

  const accessToken = await getGoogleAccessToken();
  if (!accessToken) {
    return { mode: "simulation", busy: [] };
  }

  try {
    const resp = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        timeMin: timeMinIso,
        timeMax: timeMaxIso,
        timeZone: scheduleConfig.timeZone,
        items: [{ id: routing.calendarIdSales }],
      }),
    });

    if (!resp.ok) {
      console.error("[GOOGLE CALENDAR FREEBUSY ERROR]:", resp.status, await resp.text());
      return { mode: "simulation", busy: [] };
    }

    const data = (await resp.json()) as {
      calendars?: Record<string, { busy?: BusyInterval[] }>;
    };
    const busy = data.calendars?.[routing.calendarIdSales]?.busy || [];
    return { mode: "google_calendar", busy };
  } catch (err) {
    console.error("[GOOGLE CALENDAR FREEBUSY EXCEPTION]:", err);
    return { mode: "simulation", busy: [] };
  }
}

function generateSimulatedMeetLink(): string {
  const chars = "abcdefghjkmnpqrstuvwxyz";
  const seg = (len: number) =>
    Array.from({ length: len }, () => chars[crypto.randomInt(chars.length)]).join("");
  return `${scheduleConfig.defaultMeetingBaseUrl}/${seg(3)}-${seg(4)}-${seg(3)}`;
}

/**
 * Builds clean prospect-facing Google Calendar event description.
 * Strictly includes ONLY prospect-submitted form details + Project Reference Number
 * (never internal cost notes, margins, or unconfirmed delivery dates).
 */
function buildProspectSafeEventDescription(input: CalendarCreateInput): string {
  return [
    "CAPELTON LLC — Commercial Video Consultation",
    `Project Reference Number: ${input.referenceId}`,
    `Calendar: ${scheduleConfig.calendarName}`,
    "----------------------------------------",
    `Prospect: ${input.contactName}`,
    `Company: ${input.companyName}`,
    `Email: ${input.businessEmail}`,
    `Delivery Location: ${input.jobSiteZip}`,
    `Solution of Interest: ${input.selectedModel}`,
    `Project Notes: ${input.notes?.trim() || "None provided"}`,
    "----------------------------------------",
    "Need to reschedule or cancel? Use the secure link in your confirmation email or contact sales@capelton.us.",
  ].join("\n");
}

/**
 * Creates a Google Calendar event with automatic Google Meet link and reminders (at booking + 30 min prior).
 * Invites the prospect + PAULINA_EMAIL. Falls back cleanly to webhook or safe simulation when credentials are absent.
 */
export async function createGoogleCalendarMeetEvent(
  input: CalendarCreateInput
): Promise<CalendarEventResult> {
  const routing = getUsTeamRouting();
  const startUtc = centralLocalToUtcDate(input.date, input.timeCT);
  const endUtc = new Date(startUtc.getTime() + input.durationMinutes * 60 * 1000);

  // 1. Live Google Calendar API with Google Meet conferenceData
  if (routing.calendarIdSales) {
    const accessToken = await getGoogleAccessToken();
    if (accessToken) {
      try {
        const encodedCalId = encodeURIComponent(routing.calendarIdSales);
        const eventBody = {
          summary: `Capelton US Consultation (${input.referenceId}) — ${input.companyName}`,
          description: buildProspectSafeEventDescription(input),
          start: {
            dateTime: startUtc.toISOString(),
            timeZone: scheduleConfig.timeZone,
          },
          end: {
            dateTime: endUtc.toISOString(),
            timeZone: scheduleConfig.timeZone,
          },
          attendees: [
            { email: input.businessEmail, displayName: input.contactName },
            { email: routing.paulinaEmail, displayName: scheduleConfig.hostName || "Paulina" },
          ],
          conferenceData: {
            createRequest: {
              requestId: `${input.referenceId}-${crypto.randomBytes(4).toString("hex")}`,
              conferenceSolutionKey: { type: "hangoutsMeet" },
            },
          },
          reminders: {
            useDefault: false,
            overrides: [
              { method: "email", minutes: 30 },
              { method: "popup", minutes: 30 },
              { method: "popup", minutes: 0 },
            ],
          },
          guestsCanSeeOtherGuests: false,
          guestsCanModify: false,
        };

        const resp = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/${encodedCalId}/events?conferenceDataVersion=1&sendUpdates=all`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(eventBody),
          }
        );

        if (resp.ok) {
          const created = (await resp.json()) as {
            id?: string;
            hangoutLink?: string;
            conferenceData?: { entryPoints?: { uri?: string; entryPointType?: string }[] };
          };
          const meetUri =
            created.hangoutLink ||
            created.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri ||
            generateSimulatedMeetLink();

          return {
            mode: "google_calendar",
            calendarEventId: created.id || null,
            meetingLink: meetUri,
            calendarId: routing.calendarIdSales,
          };
        } else {
          console.error("[GOOGLE CALENDAR CREATE ERROR]:", resp.status, await resp.text());
        }
      } catch (err) {
        console.error("[GOOGLE CALENDAR CREATE EXCEPTION]:", err);
      }
    }
  }

  // 2. Optional Apps Script / Webhook integration fallback
  const webhookUrl = process.env.GOOGLE_MEET_WEBHOOK_OR_CALENDAR_ID?.trim() || "";
  if (webhookUrl.startsWith("http://") || webhookUrl.startsWith("https://")) {
    try {
      const resp = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_meeting",
          calendarName: routing.calendarName,
          hostEmail: routing.paulinaEmail,
          timeZone: scheduleConfig.timeZone,
          startIso: startUtc.toISOString(),
          endIso: endUtc.toISOString(),
          ...input,
        }),
      });
      if (resp.ok) {
        const data = (await resp.json()) as { meetingLink?: string; eventId?: string };
        if (data.meetingLink && data.meetingLink.startsWith("http")) {
          return {
            mode: "webhook",
            calendarEventId: data.eventId || null,
            meetingLink: data.meetingLink,
            calendarId: routing.calendarIdSales || "webhook",
          };
        }
      }
    } catch (err) {
      console.error("[GOOGLE MEET WEBHOOK ERROR]:", err);
    }
  }

  // 3. Safe Simulation / Dry-Run Mode (when corporate accounts / Google credentials are not yet active)
  const simResult: CalendarEventResult = {
    mode: "simulation",
    calendarEventId: `sim-${input.referenceId}`,
    meetingLink: generateSimulatedMeetLink(),
    calendarId: routing.calendarIdSales || "CAPELTON_US_SALES_SIMULATION",
  };
  appendCalendarSimLog({
    action: "create_event",
    calendarName: routing.calendarName,
    hostEmail: routing.paulinaEmail,
    referenceId: input.referenceId,
    date: input.date,
    timeCT: input.timeCT,
    durationMinutes: input.durationMinutes,
    prospectEmail: input.businessEmail,
    companyName: input.companyName,
    selectedModel: input.selectedModel,
    reminders: ["0m", "30m"],
    ...simResult,
  });
  return simResult;
}

export async function updateGoogleCalendarEvent(params: {
  calendarEventId?: string | null;
  newDate: string;
  newTimeCT: string;
  durationMinutes: number;
}): Promise<boolean> {
  const routing = getUsTeamRouting();
  if (!params.calendarEventId || params.calendarEventId.startsWith("sim-") || !routing.calendarIdSales) {
    appendCalendarSimLog({
      action: "reschedule_event",
      calendarName: routing.calendarName,
      calendarEventId: params.calendarEventId || null,
      newDate: params.newDate,
      newTimeCT: params.newTimeCT,
      durationMinutes: params.durationMinutes,
    });
    return false;
  }

  const accessToken = await getGoogleAccessToken();
  if (!accessToken) return false;

  const startUtc = centralLocalToUtcDate(params.newDate, params.newTimeCT);
  const endUtc = new Date(startUtc.getTime() + params.durationMinutes * 60 * 1000);

  try {
    const resp = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
        routing.calendarIdSales
      )}/events/${encodeURIComponent(params.calendarEventId)}?sendUpdates=all`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          start: { dateTime: startUtc.toISOString(), timeZone: scheduleConfig.timeZone },
          end: { dateTime: endUtc.toISOString(), timeZone: scheduleConfig.timeZone },
        }),
      }
    );
    return resp.ok;
  } catch (err) {
    console.error("[GOOGLE CALENDAR PATCH ERROR]:", err);
    return false;
  }
}

export async function deleteGoogleCalendarEvent(calendarEventId?: string | null): Promise<boolean> {
  const routing = getUsTeamRouting();
  if (!calendarEventId || calendarEventId.startsWith("sim-") || !routing.calendarIdSales) {
    appendCalendarSimLog({
      action: "cancel_event",
      calendarName: routing.calendarName,
      calendarEventId: calendarEventId || null,
    });
    return false;
  }

  const accessToken = await getGoogleAccessToken();
  if (!accessToken) return false;

  try {
    const resp = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
        routing.calendarIdSales
      )}/events/${encodeURIComponent(calendarEventId)}?sendUpdates=all`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );
    return resp.ok || resp.status === 410;
  } catch (err) {
    console.error("[GOOGLE CALENDAR DELETE ERROR]:", err);
    return false;
  }
}
