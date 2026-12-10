import net from "node:net";
import tls from "node:tls";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

function appendOutboxLog(entry: Record<string, unknown>): void {
  const candidates = [
    process.env.OUTBOX_LOG_PATH || path.join(process.cwd(), "data", "us-outbox-log.jsonl"),
    "/tmp/capelton-us-outbox-log.jsonl",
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

export interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  salesEmail: string;
  paulinaEmail: string;
  marcosEmail: string;
  andrewEmail: string;
  financeEmail: string;
  productionEmail: string;
  designEmail: string;
}

export interface EmailAttachment {
  filename: string;
  contentType: string;
  content: string;
}

export interface SendMailOptions {
  to: string | string[];
  cc?: string | string[];
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
  attachments?: EmailAttachment[];
}

export interface SendMailResult {
  sent: boolean;
  mode: "smtp" | "dry_run";
  messageId: string;
  error?: string;
}

export function getUsSmtpConfig(): SmtpConfig {
  const salesEmail = process.env.SALES_EMAIL || process.env.SMTP_USER || "sales@capelton.us";
  return {
    host: process.env.SMTP_HOST || "smtp.office365.com",
    port: Number(process.env.SMTP_PORT || "587"),
    user: process.env.SMTP_USER || salesEmail,
    pass: process.env.SMTP_PASS || "",
    salesEmail,
    paulinaEmail: process.env.PAULINA_EMAIL || "paulina@capelton.us",
    marcosEmail: process.env.MARCOS_EMAIL || "marcos@capelton.us",
    andrewEmail: process.env.ANDREW_EMAIL || "andrew@capelton.us",
    financeEmail: process.env.FINANCE_EMAIL || "finance@capelton.us",
    productionEmail: process.env.PRODUCTION_EMAIL || "production@capelton.us",
    designEmail: process.env.DESIGN_EMAIL || "design@capelton.us",
  };
}

function normalizeAddresses(value?: string | string[]): string[] {
  if (!value) return [];
  const raw = Array.isArray(value) ? value : [value];
  return raw
    .map((addr) => addr.trim())
    .filter((addr) => addr.length > 0 && addr.includes("@"));
}

function encodeBase64Lines(str: string): string {
  const b64 = Buffer.from(str, "utf8").toString("base64");
  return b64.replace(/(.{76})/g, "$1\r\n");
}

function buildMimeMessage(
  from: string,
  toList: string[],
  ccList: string[],
  options: SendMailOptions,
  messageId: string
): string {
  const mixedBoundary = `----=_CapeltonMixed_${crypto.randomBytes(8).toString("hex")}`;
  const altBoundary = `----=_CapeltonAlt_${crypto.randomBytes(8).toString("hex")}`;
  const hasAttachments = Boolean(options.attachments && options.attachments.length > 0);

  const headers: string[] = [
    `From: "CAPELTON LLC" <${from}>`,
    `To: ${toList.join(", ")}`,
  ];
  if (ccList.length > 0) {
    headers.push(`Cc: ${ccList.join(", ")}`);
  }
  if (options.replyTo) {
    headers.push(`Reply-To: ${options.replyTo}`);
  }
  headers.push(
    `Subject: =?UTF-8?B?${Buffer.from(options.subject, "utf8").toString("base64")}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: ${messageId}`,
    "MIME-Version: 1.0"
  );

  const altPart = [
    `--${altBoundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    encodeBase64Lines(options.text),
    "",
    `--${altBoundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    encodeBase64Lines(options.html),
    "",
    `--${altBoundary}--`,
  ].join("\r\n");

  if (!hasAttachments) {
    headers.push(`Content-Type: multipart/alternative; boundary="${altBoundary}"`);
    return `${headers.join("\r\n")}\r\n\r\n${altPart}\r\n`;
  }

  headers.push(`Content-Type: multipart/mixed; boundary="${mixedBoundary}"`);
  const parts: string[] = [
    `--${mixedBoundary}`,
    `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
    "",
    altPart,
  ];

  for (const att of options.attachments || []) {
    parts.push(
      `--${mixedBoundary}`,
      `Content-Type: ${att.contentType}; name="${att.filename}"`,
      "Content-Transfer-Encoding: base64",
      `Content-Disposition: attachment; filename="${att.filename}"`,
      "",
      encodeBase64Lines(att.content)
    );
  }

  parts.push(`--${mixedBoundary}--`);
  return `${headers.join("\r\n")}\r\n\r\n${parts.join("\r\n")}\r\n`;
}

async function sendRawSmtp(
  config: SmtpConfig,
  envelopeFrom: string,
  recipients: string[],
  rawMessage: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    let socket: net.Socket | tls.TLSSocket;
    let buffer = "";
    let settled = false;

    const finish = (err?: Error) => {
      if (settled) return;
      settled = true;
      try {
        socket?.destroy();
      } catch {
        // ignore cleanup errors
      }
      if (err) reject(err);
      else resolve();
    };

    const readResponse = (): Promise<{ code: number; text: string }> => {
      return new Promise((res, rej) => {
        const onData = (chunk: Buffer) => {
          buffer += chunk.toString("utf8");
          const lines = buffer.split("\r\n");
          for (let i = 0; i < lines.length - 1; i++) {
            const line = lines[i];
            if (/^\d{3} /.test(line)) {
              const code = Number(line.slice(0, 3));
              const consumed = lines.slice(0, i + 1).join("\r\n") + "\r\n";
              buffer = buffer.slice(consumed.length);
              cleanup();
              res({ code, text: consumed.trim() });
              return;
            }
          }
        };
        const onError = (err: Error) => {
          cleanup();
          rej(err);
        };
        const onClose = () => {
          cleanup();
          rej(new Error("SMTP connection closed unexpectedly"));
        };
        const cleanup = () => {
          socket.off("data", onData);
          socket.off("error", onError);
          socket.off("close", onClose);
        };

        socket.on("data", onData);
        socket.on("error", onError);
        socket.on("close", onClose);
      });
    };

    const sendCommand = async (cmd: string, expectedCodes: number[]) => {
      socket.write(`${cmd}\r\n`);
      const resp = await readResponse();
      if (!expectedCodes.includes(resp.code)) {
        throw new Error(`SMTP command failed (${resp.code}): ${resp.text}`);
      }
      return resp;
    };

    const runProtocol = async () => {
      try {
        const greeting = await readResponse();
        if (greeting.code !== 220) {
          throw new Error(`Unexpected SMTP greeting (${greeting.code}): ${greeting.text}`);
        }

        const ehloHost = "capelton.us";
        await sendCommand(`EHLO ${ehloHost}`, [250]);

        if (config.port !== 465) {
          await sendCommand("STARTTLS", [220]);
          const upgraded = tls.connect({
            socket: socket as net.Socket,
            servername: config.host,
            minVersion: "TLSv1.2",
          });
          await new Promise<void>((res, rej) => {
            upgraded.once("secureConnect", () => res());
            upgraded.once("error", rej);
          });
          socket = upgraded;
          buffer = "";
          await sendCommand(`EHLO ${ehloHost}`, [250]);
        }

        await sendCommand("AUTH LOGIN", [334]);
        await sendCommand(Buffer.from(config.user, "utf8").toString("base64"), [334]);
        await sendCommand(Buffer.from(config.pass, "utf8").toString("base64"), [235]);

        await sendCommand(`MAIL FROM:<${envelopeFrom}>`, [250]);
        for (const rcpt of recipients) {
          await sendCommand(`RCPT TO:<${rcpt}>`, [250, 251]);
        }

        await sendCommand("DATA", [354]);
        const stuffed = rawMessage.replace(/\r\n\./g, "\r\n..");
        socket.write(`${stuffed}\r\n.\r\n`);
        const dataResp = await readResponse();
        if (dataResp.code !== 250) {
          throw new Error(`SMTP DATA rejected (${dataResp.code}): ${dataResp.text}`);
        }

        try {
          await sendCommand("QUIT", [221]);
        } catch {
          // ignore quit errors after acceptance
        }
        finish();
      } catch (err) {
        finish(err instanceof Error ? err : new Error(String(err)));
      }
    };

    if (config.port === 465) {
      socket = tls.connect(
        {
          host: config.host,
          port: config.port,
          servername: config.host,
          minVersion: "TLSv1.2",
        },
        () => {
          void runProtocol();
        }
      );
    } else {
      socket = net.createConnection({ host: config.host, port: config.port }, () => {
        void runProtocol();
      });
    }

    socket.setTimeout(15000, () => {
      finish(new Error("SMTP connection timed out"));
    });
    socket.on("error", (err) => finish(err));
  });
}

export async function sendUsEmail(options: SendMailOptions): Promise<SendMailResult> {
  const config = getUsSmtpConfig();
  const toList = normalizeAddresses(options.to);
  const ccList = normalizeAddresses(options.cc);
  const recipients = Array.from(new Set([...toList, ...ccList]));
  const messageId = `<${crypto.randomUUID()}@capelton.us>`;

  if (recipients.length === 0) {
    return {
      sent: false,
      mode: "dry_run",
      messageId,
      error: "No valid recipient email addresses provided.",
    };
  }

  // Safe simulation / dry-run with disk audit log when SMTP_PASS is not yet provisioned
  if (!config.pass || config.pass.includes("REPLACE_WITH")) {
    const logPayload = {
      mode: "dry_run",
      host: config.host,
      port: config.port,
      from: config.user,
      to: toList,
      cc: ccList,
      replyTo: options.replyTo || null,
      subject: options.subject,
      attachments: (options.attachments || []).map((a) => a.filename),
      messageId,
    };
    console.log("[CAPELTON US MAILER - SIMULATION MODE (SMTP_PASS not active)]", logPayload);
    appendOutboxLog(logPayload);
    return { sent: true, mode: "dry_run", messageId };
  }

  const rawMime = buildMimeMessage(config.user, toList, ccList, options, messageId);

  try {
    await sendRawSmtp(config, config.user, recipients, rawMime);
    appendOutboxLog({
      mode: "smtp",
      status: "sent",
      from: config.user,
      to: toList,
      cc: ccList,
      subject: options.subject,
      messageId,
    });
    return { sent: true, mode: "smtp", messageId };
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error("[CAPELTON US MAILER ERROR]:", errMsg);
    appendOutboxLog({
      mode: "smtp_fallback_disk",
      status: "queued_on_disk",
      from: config.user,
      to: toList,
      cc: ccList,
      subject: options.subject,
      messageId,
      error: errMsg,
    });
    return { sent: false, mode: "smtp", messageId, error: errMsg };
  }
}

export function buildMeetingIcs(params: {
  uid: string;
  date: string; // YYYY-MM-DD in America/Chicago
  timeCT: string; // HH:mm in America/Chicago
  durationMinutes: number;
  summary: string;
  description: string;
  location: string;
  organizerEmail: string;
  attendeeEmail: string;
  hostEmail?: string;
  status?: "CONFIRMED" | "CANCELLED";
  sequence?: number;
}): string {
  const [year, month, day] = params.date.split("-").map(Number);
  const [hour, minute] = params.timeCT.split(":").map(Number);

  const startLocal = `${String(year).padStart(4, "0")}${String(month).padStart(2, "0")}${String(day).padStart(2, "0")}T${String(hour).padStart(2, "0")}${String(minute).padStart(2, "0")}00`;

  const endTotalMinutes = hour * 60 + minute + params.durationMinutes;
  const endHour = Math.floor(endTotalMinutes / 60) % 24;
  const endMin = endTotalMinutes % 60;
  const endLocal = `${String(year).padStart(4, "0")}${String(month).padStart(2, "0")}${String(day).padStart(2, "0")}T${String(endHour).padStart(2, "0")}${String(endMin).padStart(2, "0")}00`;

  const dtStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const status = params.status || "CONFIRMED";
  const method = status === "CANCELLED" ? "CANCEL" : "REQUEST";
  const escapedDesc = params.description.replace(/\n/g, "\\n");

  const attendees = [`ATTENDEE;RSVP=TRUE:mailto:${params.attendeeEmail}`];
  if (params.hostEmail && params.hostEmail.toLowerCase() !== params.attendeeEmail.toLowerCase()) {
    attendees.push(`ATTENDEE;RSVP=TRUE:mailto:${params.hostEmail}`);
  }

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CAPELTON LLC//US Commercial Scheduler//EN",
    `METHOD:${method}`,
    "BEGIN:VTIMEZONE",
    "TZID:America/Chicago",
    "BEGIN:STANDARD",
    "DTSTART:19701101T020000",
    "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU",
    "TZOFFSETFROM:-0500",
    "TZOFFSETTO:-0600",
    "TZNAME:CST",
    "END:STANDARD",
    "BEGIN:DAYLIGHT",
    "DTSTART:19700308T020000",
    "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU",
    "TZOFFSETFROM:-0600",
    "TZOFFSETTO:-0500",
    "TZNAME:CDT",
    "END:DAYLIGHT",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:${params.uid}@capelton.us`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=America/Chicago:${startLocal}`,
    `DTEND;TZID=America/Chicago:${endLocal}`,
    `SUMMARY:${params.summary}`,
    `DESCRIPTION:${escapedDesc}`,
    `LOCATION:${params.location}`,
    `ORGANIZER;CN=CAPELTON LLC:mailto:${params.organizerEmail}`,
    ...attendees,
    `STATUS:${status}`,
    `SEQUENCE:${params.sequence ?? 0}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Capelton US Video Meeting starts in 30 minutes",
    "TRIGGER:-PT30M",
    "END:VALARM",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Capelton US Video Meeting is starting now",
    "TRIGGER:PT0M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
