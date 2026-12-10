import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { sendUsEmail, getUsSmtpConfig } from "@/lib/us-mailer";
import { generateProjectReferenceId } from "@/lib/us-meetings-store";

function persistRfqFallback(record: Record<string, unknown>): void {
  const candidates = [
    process.env.RFQ_STORE_PATH || path.join(process.cwd(), "data", "us-rfqs.jsonl"),
    "/tmp/capelton-us-rfqs.jsonl",
  ];
  const line = `${JSON.stringify({ createdAt: new Date().toISOString(), ...record })}\n`;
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

export interface RFQPayload {
  companyName: string;
  contactName: string;
  businessEmail: string;
  phone?: string;
  jobSiteZip: string;
  selectedModel: string;
  acquisitionMode?: string;
  notes?: string;
  projectScope?: string;
  attribution?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
    gclid?: string;
  };
}

const EXACT_CONFIRMATION_MESSAGE =
  "Thank you for your interest in Capelton. We have received your project details and our team will follow up through your preferred method of communication.";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  try {
    const body: RFQPayload = await request.json();

    if (
      !body.companyName?.trim() ||
      !body.contactName?.trim() ||
      !body.businessEmail?.trim() ||
      !body.jobSiteZip?.trim() ||
      !body.selectedModel?.trim()
    ) {
      return NextResponse.json(
        {
          error:
            "Missing required fields. Please provide Contact Name, Company Name, Corporate Email, Delivery Location, and Solution of Interest.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.businessEmail.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid corporate email address." },
        { status: 400 }
      );
    }

    const referenceId = generateProjectReferenceId();
    const notesText = (body.notes || body.projectScope || "").trim();
    const smtp = getUsSmtpConfig();

    const attr = body.attribution || {};
    const attributionLines = [
      attr.utm_source ? `UTM Source: ${attr.utm_source}` : "",
      attr.utm_medium ? `UTM Medium: ${attr.utm_medium}` : "",
      attr.utm_campaign ? `UTM Campaign: ${attr.utm_campaign}` : "",
      attr.utm_term ? `UTM Term: ${attr.utm_term}` : "",
      attr.utm_content ? `UTM Content: ${attr.utm_content}` : "",
      attr.gclid ? `GCLID: ${attr.gclid}` : "",
    ].filter(Boolean);

    // 1. Send lead notification to Paulina (PAULINA_EMAIL) with backup copy to sales@capelton.us (SALES_EMAIL)
    const internalText = [
      `New Capelton US Email RFQ (${referenceId})`,
      "======================================",
      `Project Reference Number: ${referenceId}`,
      `Preferred Follow-Up: Email`,
      `Contact Name: ${body.contactName}`,
      `Company: ${body.companyName}`,
      `Email: ${body.businessEmail}`,
      body.phone ? `Client Phone (optional): ${body.phone}` : "",
      `Delivery Location: ${body.jobSiteZip}`,
      `Solution of Interest: ${body.selectedModel}`,
      `Notes: ${notesText || "N/A"}`,
      ...(attributionLines.length ? ["", "Campaign Attribution:", ...attributionLines] : []),
    ]
      .filter(Boolean)
      .join("\n");

    const internalHtml = `
      <div style="font-family:Arial,sans-serif;max-width:600px;color:#1d1d1f;">
        <h2 style="color:#00b140;margin-bottom:4px;">New Capelton US Quote Request</h2>
        <p style="margin-top:0;color:#6e6e73;font-size:13px;">Project Reference Number: <strong>${escapeHtml(referenceId)}</strong> · Channel: <strong>Email</strong></p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin:16px 0;">
          <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Contact Name</td><td style="padding:8px;border-bottom:1px solid #eee;"><strong>${escapeHtml(body.contactName)}</strong></td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Company</td><td style="padding:8px;border-bottom:1px solid #eee;"><strong>${escapeHtml(body.companyName)}</strong></td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Corporate Email</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="mailto:${escapeHtml(body.businessEmail)}">${escapeHtml(body.businessEmail)}</a></td></tr>
          ${body.phone ? `<tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Client Phone</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(body.phone)}</td></tr>` : ""}
          <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Delivery Location</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(body.jobSiteZip)}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Solution of Interest</td><td style="padding:8px;border-bottom:1px solid #eee;"><strong>${escapeHtml(body.selectedModel)}</strong></td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Project Notes</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(notesText || "N/A")}</td></tr>
        </table>
        ${attributionLines.length ? `<p style="font-size:12px;color:#6e6e73;"><strong>Attribution:</strong> ${escapeHtml(attributionLines.join(" | "))}</p>` : ""}
      </div>
    `;

    const ccBackup =
      smtp.salesEmail.toLowerCase() !== smtp.paulinaEmail.toLowerCase()
        ? [smtp.salesEmail]
        : undefined;

    const internalMail = await sendUsEmail({
      to: smtp.paulinaEmail,
      cc: ccBackup,
      replyTo: body.businessEmail.trim(),
      subject: `[Capelton US RFQ · ${referenceId}] ${body.selectedModel} — ${body.companyName}`,
      text: internalText,
      html: internalHtml,
    });

    // 2. Send auto-confirmation to prospect from sales@capelton.us
    const clientText = [
      `Hello ${body.contactName},`,
      "",
      EXACT_CONFIRMATION_MESSAGE,
      "",
      `Project Reference Number: ${referenceId}`,
      `Solution of Interest: ${body.selectedModel}`,
      `Delivery Location: ${body.jobSiteZip}`,
      "",
      "Please reference this number in any follow-up email with our team.",
      "",
      "Best regards,",
      "CAPELTON LLC",
      "sales@capelton.us | https://capelton.us",
    ].join("\n");

    const clientHtml = `
      <div style="font-family:Arial,sans-serif;max-width:600px;color:#1d1d1f;">
        <h2 style="color:#00b140;">CAPELTON LLC — Quote Request Received</h2>
        <p>Hello ${escapeHtml(body.contactName)},</p>
        <p>${EXACT_CONFIRMATION_MESSAGE}</p>
        <div style="background:#f5f5f7;padding:16px;border-radius:12px;font-size:14px;margin:20px 0;">
          <p style="margin:4px 0;"><strong>Project Reference Number:</strong> ${escapeHtml(referenceId)}</p>
          <p style="margin:4px 0;"><strong>Solution of Interest:</strong> ${escapeHtml(body.selectedModel)}</p>
          <p style="margin:4px 0;"><strong>Delivery Location:</strong> ${escapeHtml(body.jobSiteZip)}</p>
        </div>
        <p style="font-size:13px;color:#6e6e73;">CAPELTON LLC · <a href="mailto:sales@capelton.us">sales@capelton.us</a> · <a href="https://capelton.us">capelton.us</a></p>
      </div>
    `;

    await sendUsEmail({
      to: body.businessEmail.trim(),
      replyTo: smtp.salesEmail,
      subject: `Capelton US — Quote Request Confirmation (${referenceId})`,
      text: clientText,
      html: clientHtml,
    });

    persistRfqFallback({
      referenceId,
      contactName: body.contactName.trim(),
      companyName: body.companyName.trim(),
      businessEmail: body.businessEmail.trim(),
      phone: body.phone?.trim() || "",
      jobSiteZip: body.jobSiteZip.trim(),
      selectedModel: body.selectedModel.trim(),
      notes: notesText,
      attribution: body.attribution || {},
      routedTo: smtp.paulinaEmail,
      ccBackup: ccBackup || [],
      deliveryMode: internalMail.mode,
    });

    return NextResponse.json(
      {
        success: true,
        referenceId,
        quoteId: referenceId,
        deliveryMode: internalMail.mode,
        message: EXACT_CONFIRMATION_MESSAGE,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("[CAPELTON US RFQ ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "We could not submit your request right now. Please try again or email sales@capelton.us directly.",
      },
      { status: 500 }
    );
  }
}
