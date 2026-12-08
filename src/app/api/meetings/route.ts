import { NextResponse } from "next/server";
import {
  getAvailableSchedule,
  isSlotValidAndOpen,
  createBookingRecord,
  rescheduleBookingRecord,
  cancelBookingRecord,
  generateProjectReferenceId,
  generateManageToken,
  MeetingAttribution,
} from "@/lib/us-meetings-store";
import {
  createGoogleCalendarMeetEvent,
  updateGoogleCalendarEvent,
  deleteGoogleCalendarEvent,
  getUsTeamRouting,
} from "@/lib/google-calendar";
import { sendUsEmail, getUsSmtpConfig, buildMeetingIcs } from "@/lib/us-mailer";

const EXACT_CONFIRMATION_MESSAGE =
  "Thank you for your interest in Capelton. We have received your project details and our team will follow up through your preferred method of communication.";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildManageUrl(referenceId: string, manageToken: string): string {
  return `https://capelton.us/contact?manageRef=${encodeURIComponent(
    referenceId
  )}&token=${encodeURIComponent(manageToken)}#rfq`;
}

/**
 * GET /api/meetings
 * Returns Central Time (CT) available dates & slots combining:
 * - Configurable schedule windows
 * - Strict 60-minute grace window (now + 60 min)
 * - Local anti-double-booking store
 * - Live Google Calendar FreeBusy ("CAPELTON US | Sales & Meetings") when configured
 */
export async function GET() {
  try {
    const schedule = await getAvailableSchedule();
    return NextResponse.json({ success: true, ...schedule }, { status: 200 });
  } catch (error) {
    console.error("[CAPELTON US MEETINGS GET ERROR]:", error);
    return NextResponse.json(
      { error: "Unable to load Central Time availability." },
      { status: 500 }
    );
  }
}

/**
 * POST /api/meetings
 * Books a Central Time (CT) video meeting on "CAPELTON US | Sales & Meetings":
 * - Enforces 60-minute grace window & prevents double bookings
 * - Generates unified Project Reference Number (CAP-US-YYYYMM-XXXX) & secure manageToken
 * - Creates Google Calendar event + Google Meet link inviting prospect & PAULINA_EMAIL
 *   with automatic reminders (at booking + 30 min prior)
 * - Sends notification to PAULINA_EMAIL with backup CC to SALES_EMAIL + client confirmation
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      contactName: string;
      companyName: string;
      businessEmail: string;
      phone?: string;
      jobSiteZip: string;
      selectedModel: string;
      notes?: string;
      date: string;
      timeCT: string;
      attribution?: MeetingAttribution;
    };

    if (
      !body.contactName?.trim() ||
      !body.companyName?.trim() ||
      !body.businessEmail?.trim() ||
      !body.jobSiteZip?.trim() ||
      !body.selectedModel?.trim() ||
      !body.date?.trim() ||
      !body.timeCT?.trim()
    ) {
      return NextResponse.json(
        {
          error:
            "Please complete all required project fields and select a Central Time date and slot.",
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

    const slotCheck = await isSlotValidAndOpen(body.date.trim(), body.timeCT.trim());
    if (!slotCheck.valid) {
      return NextResponse.json(
        {
          error: slotCheck.reason || "Selected time slot is no longer available.",
          code: slotCheck.code || "SLOT_UNAVAILABLE",
        },
        { status: slotCheck.code === "GRACE_WINDOW" ? 422 : 409 }
      );
    }

    const referenceId = generateProjectReferenceId();
    const manageToken = generateManageToken();
    const manageUrl = buildManageUrl(referenceId, manageToken);

    const calendarResult = await createGoogleCalendarMeetEvent({
      referenceId,
      date: body.date.trim(),
      timeCT: body.timeCT.trim(),
      durationMinutes: 30,
      contactName: body.contactName.trim(),
      companyName: body.companyName.trim(),
      businessEmail: body.businessEmail.trim(),
      jobSiteZip: body.jobSiteZip.trim(),
      selectedModel: body.selectedModel.trim(),
      notes: body.notes?.trim() || "",
    });

    let booking;
    try {
      booking = createBookingRecord({
        referenceId,
        bookingId: referenceId,
        manageToken,
        calendarEventId: calendarResult.calendarEventId,
        calendarMode: calendarResult.mode,
        date: body.date.trim(),
        timeCT: body.timeCT.trim(),
        meetingLink: calendarResult.meetingLink,
        contactName: body.contactName.trim(),
        companyName: body.companyName.trim(),
        businessEmail: body.businessEmail.trim(),
        phone: body.phone?.trim() || "",
        jobSiteZip: body.jobSiteZip.trim(),
        selectedModel: body.selectedModel.trim(),
        notes: body.notes?.trim() || "",
        attribution: body.attribution,
      });
    } catch (err) {
      if (err instanceof Error && err.message === "SLOT_CONFLICT") {
        return NextResponse.json(
          {
            error:
              "That Central Time slot was just reserved. Please select another available time.",
            code: "SLOT_CONFLICT",
          },
          { status: 409 }
        );
      }
      throw err;
    }

    const smtp = getUsSmtpConfig();
    const routing = getUsTeamRouting();

    const icsContent = buildMeetingIcs({
      uid: booking.referenceId,
      date: booking.date,
      timeCT: booking.timeCT,
      durationMinutes: booking.durationMinutes,
      summary: `Capelton US Consultation (${booking.referenceId}) — ${booking.companyName}`,
      description: `CAPELTON LLC Video Consultation\nProject Reference Number: ${booking.referenceId}\nSolution: ${booking.selectedModel}\nDelivery Location: ${booking.jobSiteZip}\nMeeting Link: ${booking.meetingLink}\nNotes: ${booking.notes || "None provided"}`,
      location: booking.meetingLink,
      organizerEmail: smtp.salesEmail,
      attendeeEmail: booking.businessEmail,
      hostEmail: routing.paulinaEmail,
      status: "CONFIRMED",
      sequence: booking.sequence,
    });

    const icsAttachment = {
      filename: `capelton-meeting-${booking.referenceId}.ics`,
      contentType: "text/calendar; charset=utf-8; method=REQUEST",
      content: icsContent,
    };

    // 1. Notify Paulina (PAULINA_EMAIL) with backup copy to sales@capelton.us (SALES_EMAIL)
    const ccBackup =
      routing.salesEmail.toLowerCase() !== routing.paulinaEmail.toLowerCase()
        ? [routing.salesEmail]
        : undefined;

    await sendUsEmail({
      to: routing.paulinaEmail,
      cc: ccBackup,
      replyTo: booking.businessEmail,
      subject: `[Capelton US Meeting · ${booking.referenceId}] ${booking.date} ${booking.timeLabelCT} — ${booking.companyName}`,
      text: [
        `New Capelton US Video Meeting Booked (${booking.referenceId})`,
        `Calendar: ${routing.calendarName} (${booking.calendarMode})`,
        `Date & Time: ${booking.date} at ${booking.timeLabelCT} (${booking.durationMinutes} min)`,
        `Google Meet Link: ${booking.meetingLink}`,
        `Prospect: ${booking.contactName}`,
        `Company: ${booking.companyName}`,
        `Email: ${booking.businessEmail}`,
        `Delivery Location: ${booking.jobSiteZip}`,
        `Solution of Interest: ${booking.selectedModel}`,
        `Project Notes: ${booking.notes || "N/A"}`,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#1d1d1f;">
          <h2 style="color:#00b140;margin-bottom:4px;">New Video Meeting — ${escapeHtml(routing.calendarName)}</h2>
          <p style="margin-top:0;color:#6e6e73;font-size:13px;">Project Reference Number: <strong>${escapeHtml(booking.referenceId)}</strong></p>
          <div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:14px;border-radius:12px;margin:16px 0;">
            <p style="margin:4px 0;"><strong>Date &amp; Time:</strong> ${escapeHtml(booking.date)} · ${escapeHtml(booking.timeLabelCT)} (${booking.durationMinutes} min)</p>
            <p style="margin:4px 0;"><strong>Google Meet:</strong> <a href="${escapeHtml(booking.meetingLink)}">${escapeHtml(booking.meetingLink)}</a></p>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Prospect</td><td style="padding:8px;border-bottom:1px solid #eee;"><strong>${escapeHtml(booking.contactName)}</strong></td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Company</td><td style="padding:8px;border-bottom:1px solid #eee;"><strong>${escapeHtml(booking.companyName)}</strong></td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(booking.businessEmail)}</td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Delivery Location</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(booking.jobSiteZip)}</td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Solution</td><td style="padding:8px;border-bottom:1px solid #eee;"><strong>${escapeHtml(booking.selectedModel)}</strong></td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Notes</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(booking.notes || "N/A")}</td></tr>
          </table>
        </div>
      `,
      attachments: [icsAttachment],
    });

    // 2. Send immediate prospect confirmation + .ics invite + secure reschedule/cancel link
    await sendUsEmail({
      to: booking.businessEmail,
      replyTo: smtp.salesEmail,
      subject: `Capelton US — Video Meeting Confirmed (${booking.referenceId} · ${booking.date} ${booking.timeLabelCT})`,
      text: [
        `Hello ${booking.contactName},`,
        "",
        EXACT_CONFIRMATION_MESSAGE,
        "",
        `Project Reference Number: ${booking.referenceId}`,
        `Date & Time: ${booking.date} at ${booking.timeLabelCT}`,
        `Google Meet Link: ${booking.meetingLink}`,
        `Solution of Interest: ${booking.selectedModel}`,
        "",
        `Reschedule or Cancel Securely: ${manageUrl}`,
        "",
        "Best regards,",
        "CAPELTON LLC",
        "sales@capelton.us | https://capelton.us",
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#1d1d1f;">
          <h2 style="color:#00b140;">CAPELTON LLC — Video Meeting Confirmed</h2>
          <p>Hello ${escapeHtml(booking.contactName)},</p>
          <p>${EXACT_CONFIRMATION_MESSAGE}</p>
          <div style="background:#f5f5f7;padding:16px;border-radius:12px;font-size:14px;margin:20px 0;">
            <p style="margin:4px 0;"><strong>Project Reference Number:</strong> ${escapeHtml(booking.referenceId)}</p>
            <p style="margin:4px 0;"><strong>Date &amp; Time:</strong> ${escapeHtml(booking.date)} · ${escapeHtml(booking.timeLabelCT)}</p>
            <p style="margin:4px 0;"><strong>Google Meet Link:</strong> <a href="${escapeHtml(booking.meetingLink)}">${escapeHtml(booking.meetingLink)}</a></p>
            <p style="margin:4px 0;"><strong>Solution:</strong> ${escapeHtml(booking.selectedModel)}</p>
          </div>
          <p style="font-size:13px;color:#515154;">Need to reschedule or cancel? <a href="${escapeHtml(manageUrl)}">Manage your appointment securely here</a> or reply to <a href="mailto:sales@capelton.us">sales@capelton.us</a>.</p>
          <p style="font-size:12px;color:#6e6e73;">CAPELTON LLC · sales@capelton.us</p>
        </div>
      `,
      attachments: [icsAttachment],
    });

    return NextResponse.json(
      {
        success: true,
        referenceId: booking.referenceId,
        bookingId: booking.referenceId,
        manageToken: booking.manageToken,
        manageUrl,
        calendarMode: booking.calendarMode,
        date: booking.date,
        timeCT: booking.timeCT,
        timeLabelCT: booking.timeLabelCT,
        meetingLink: booking.meetingLink,
        reminders: ["At booking confirmation", "30 minutes prior"],
        message: EXACT_CONFIRMATION_MESSAGE,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[CAPELTON US MEETINGS POST ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "We could not schedule your video meeting right now. Please try again or email sales@capelton.us.",
      },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/meetings — Reschedule via secure manageToken or (referenceId + businessEmail).
 */
export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      referenceId?: string;
      bookingId?: string;
      businessEmail?: string;
      manageToken?: string;
      newDate: string;
      newTimeCT: string;
    };

    const refId = (body.referenceId || body.bookingId || "").trim();
    if (!refId || (!body.businessEmail?.trim() && !body.manageToken?.trim()) || !body.newDate || !body.newTimeCT) {
      return NextResponse.json(
        { error: "Project Reference Number, verification (token or email), new date, and new Central Time slot are required." },
        { status: 400 }
      );
    }

    const updated = await rescheduleBookingRecord({
      referenceId: refId,
      businessEmail: body.businessEmail,
      manageToken: body.manageToken,
      newDate: body.newDate,
      newTimeCT: body.newTimeCT,
    });

    await updateGoogleCalendarEvent({
      calendarEventId: updated.calendarEventId,
      newDate: updated.date,
      newTimeCT: updated.timeCT,
      durationMinutes: updated.durationMinutes,
    });

    const smtp = getUsSmtpConfig();
    const routing = getUsTeamRouting();
    const icsContent = buildMeetingIcs({
      uid: updated.referenceId,
      date: updated.date,
      timeCT: updated.timeCT,
      durationMinutes: updated.durationMinutes,
      summary: `Capelton US Consultation (Rescheduled · ${updated.referenceId}) — ${updated.companyName}`,
      description: `Rescheduled CAPELTON LLC Video Meeting\nProject Reference Number: ${updated.referenceId}\nMeeting Link: ${updated.meetingLink}`,
      location: updated.meetingLink,
      organizerEmail: smtp.salesEmail,
      attendeeEmail: updated.businessEmail,
      hostEmail: routing.paulinaEmail,
      status: "CONFIRMED",
      sequence: updated.sequence,
    });

    const icsAttachment = {
      filename: `capelton-meeting-${updated.referenceId}.ics`,
      contentType: "text/calendar; charset=utf-8; method=REQUEST",
      content: icsContent,
    };

    const ccBackup =
      routing.salesEmail.toLowerCase() !== routing.paulinaEmail.toLowerCase()
        ? [routing.salesEmail]
        : undefined;

    await Promise.all([
      sendUsEmail({
        to: routing.paulinaEmail,
        cc: ccBackup,
        subject: `[Rescheduled · ${updated.referenceId}] Capelton US Video Meeting → ${updated.date} ${updated.timeLabelCT}`,
        text: `Meeting ${updated.referenceId} (${updated.companyName}) was rescheduled to ${updated.date} at ${updated.timeLabelCT}. Link: ${updated.meetingLink}`,
        html: `<p>Meeting <strong>${escapeHtml(updated.referenceId)}</strong> (${escapeHtml(updated.companyName)}) was rescheduled to <strong>${escapeHtml(updated.date)} · ${escapeHtml(updated.timeLabelCT)}</strong>.</p><p>Link: <a href="${escapeHtml(updated.meetingLink)}">${escapeHtml(updated.meetingLink)}</a></p>`,
        attachments: [icsAttachment],
      }),
      sendUsEmail({
        to: updated.businessEmail,
        replyTo: smtp.salesEmail,
        subject: `Capelton US — Video Meeting Rescheduled (${updated.referenceId})`,
        text: `Your video meeting (${updated.referenceId}) has been rescheduled to ${updated.date} at ${updated.timeLabelCT}.\nGoogle Meet Link: ${updated.meetingLink}`,
        html: `<p>Your Capelton US video meeting (<strong>${escapeHtml(updated.referenceId)}</strong>) has been rescheduled to <strong>${escapeHtml(updated.date)} · ${escapeHtml(updated.timeLabelCT)}</strong>.</p><p>Google Meet Link: <a href="${escapeHtml(updated.meetingLink)}">${escapeHtml(updated.meetingLink)}</a></p>`,
        attachments: [icsAttachment],
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        referenceId: updated.referenceId,
        bookingId: updated.referenceId,
        date: updated.date,
        timeCT: updated.timeCT,
        timeLabelCT: updated.timeLabelCT,
        meetingLink: updated.meetingLink,
        message: "Your video meeting has been rescheduled.",
      },
      { status: 200 }
    );
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unable to reschedule meeting.";
    const status = msg === "NOT_FOUND" ? 404 : 409;
    return NextResponse.json(
      {
        error:
          msg === "NOT_FOUND"
            ? "No active meeting matched that Project Reference Number and verification."
            : msg,
      },
      { status }
    );
  }
}

/**
 * DELETE /api/meetings — Cancel via secure manageToken or (referenceId + businessEmail) and release slot.
 */
export async function DELETE(request: Request) {
  try {
    const body = (await request.json()) as {
      referenceId?: string;
      bookingId?: string;
      businessEmail?: string;
      manageToken?: string;
    };

    const refId = (body.referenceId || body.bookingId || "").trim();
    if (!refId || (!body.businessEmail?.trim() && !body.manageToken?.trim())) {
      return NextResponse.json(
        { error: "Project Reference Number and verification (token or email) are required to cancel." },
        { status: 400 }
      );
    }

    const cancelled = cancelBookingRecord({
      referenceId: refId,
      businessEmail: body.businessEmail,
      manageToken: body.manageToken,
    });

    await deleteGoogleCalendarEvent(cancelled.calendarEventId);

    const smtp = getUsSmtpConfig();
    const routing = getUsTeamRouting();

    const icsContent = buildMeetingIcs({
      uid: cancelled.referenceId,
      date: cancelled.date,
      timeCT: cancelled.timeCT,
      durationMinutes: cancelled.durationMinutes,
      summary: `CANCELLED: Capelton US Consultation (${cancelled.referenceId}) — ${cancelled.companyName}`,
      description: `This video meeting (${cancelled.referenceId}) has been cancelled.`,
      location: cancelled.meetingLink,
      organizerEmail: smtp.salesEmail,
      attendeeEmail: cancelled.businessEmail,
      hostEmail: routing.paulinaEmail,
      status: "CANCELLED",
      sequence: cancelled.sequence,
    });

    const icsAttachment = {
      filename: `capelton-meeting-${cancelled.referenceId}-cancel.ics`,
      contentType: "text/calendar; charset=utf-8; method=CANCEL",
      content: icsContent,
    };

    const ccBackup =
      routing.salesEmail.toLowerCase() !== routing.paulinaEmail.toLowerCase()
        ? [routing.salesEmail]
        : undefined;

    await Promise.all([
      sendUsEmail({
        to: routing.paulinaEmail,
        cc: ccBackup,
        subject: `[Cancelled · ${cancelled.referenceId}] Capelton US Video Meeting`,
        text: `Meeting ${cancelled.referenceId} (${cancelled.companyName}) for ${cancelled.date} at ${cancelled.timeLabelCT} has been cancelled.`,
        html: `<p>Meeting <strong>${escapeHtml(cancelled.referenceId)}</strong> (${escapeHtml(cancelled.companyName)}) for ${escapeHtml(cancelled.date)} · ${escapeHtml(cancelled.timeLabelCT)} has been cancelled. The slot is now open.</p>`,
        attachments: [icsAttachment],
      }),
      sendUsEmail({
        to: cancelled.businessEmail,
        replyTo: smtp.salesEmail,
        subject: `Capelton US — Video Meeting Cancelled (${cancelled.referenceId})`,
        text: `Your video meeting (${cancelled.referenceId}) scheduled for ${cancelled.date} at ${cancelled.timeLabelCT} has been cancelled. You may schedule a new time anytime at https://capelton.us/contact or email sales@capelton.us.`,
        html: `<p>Your video meeting (<strong>${escapeHtml(cancelled.referenceId)}</strong>) for ${escapeHtml(cancelled.date)} · ${escapeHtml(cancelled.timeLabelCT)} has been cancelled.</p><p>You may schedule a new slot anytime at <a href="https://capelton.us/contact">capelton.us/contact</a> or contact <a href="mailto:sales@capelton.us">sales@capelton.us</a>.</p>`,
        attachments: [icsAttachment],
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        referenceId: cancelled.referenceId,
        bookingId: cancelled.referenceId,
        message: "Your video meeting has been cancelled and the time slot has been released.",
      },
      { status: 200 }
    );
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unable to cancel meeting.";
    return NextResponse.json(
      {
        error:
          msg === "NOT_FOUND"
            ? "No meeting matched that Project Reference Number and verification."
            : msg,
      },
      { status: msg === "NOT_FOUND" ? 404 : 500 }
    );
  }
}
