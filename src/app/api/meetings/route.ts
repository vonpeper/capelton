import { NextResponse } from "next/server";
import {
  getAvailableSchedule,
  isSlotValidAndOpen,
  provisionGoogleMeetLink,
  createBookingRecord,
  rescheduleBookingRecord,
  cancelBookingRecord,
  MeetingAttribution,
} from "@/lib/us-meetings-store";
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

/**
 * GET /api/meetings
 * Returns upcoming Central Time (CT) available dates & slots minus already-booked slots.
 */
export async function GET() {
  try {
    const schedule = getAvailableSchedule();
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
 * Books a Central Time (CT) video meeting, prevents double bookings,
 * emails Marcos + sales@capelton.us with project details, and emails client confirmation + .ics invite.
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

    const slotCheck = isSlotValidAndOpen(body.date.trim(), body.timeCT.trim());
    if (!slotCheck.valid) {
      return NextResponse.json(
        { error: slotCheck.reason || "Selected time slot is no longer available." },
        { status: 409 }
      );
    }

    const dateStamp = new Date().toISOString().slice(0, 7).replace("-", "");
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const bookingId = `CAP-MTG-${dateStamp}-${randomNum}`;

    const meetingLink = await provisionGoogleMeetLink({
      bookingId,
      date: body.date.trim(),
      timeCT: body.timeCT.trim(),
      contactName: body.contactName.trim(),
      companyName: body.companyName.trim(),
      businessEmail: body.businessEmail.trim(),
      selectedModel: body.selectedModel.trim(),
    });

    let booking;
    try {
      booking = createBookingRecord({
        bookingId,
        date: body.date.trim(),
        timeCT: body.timeCT.trim(),
        meetingLink,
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
          },
          { status: 409 }
        );
      }
      throw err;
    }

    const smtp = getUsSmtpConfig();
    const icsContent = buildMeetingIcs({
      uid: booking.bookingId,
      date: booking.date,
      timeCT: booking.timeCT,
      durationMinutes: booking.durationMinutes,
      summary: `Capelton US Video Consultation — ${booking.companyName} (${booking.selectedModel})`,
      description: `CAPELTON LLC Video Meeting\nReference ID: ${booking.bookingId}\nModel: ${booking.selectedModel}\nLocation: ${booking.jobSiteZip}\nMeeting Link: ${booking.meetingLink}\nNotes: ${booking.notes || "N/A"}`,
      location: booking.meetingLink,
      organizerEmail: smtp.user,
      attendeeEmail: booking.businessEmail,
      status: "CONFIRMED",
      sequence: booking.sequence,
    });

    const icsAttachment = {
      filename: `capelton-meeting-${booking.bookingId}.ics`,
      contentType: "text/calendar; charset=utf-8; method=REQUEST",
      content: icsContent,
    };

    // 1. Notify Marcos + sales@capelton.us with complete project details & slot
    const internalRecipients = Array.from(new Set([smtp.marcosEmail, smtp.user]));
    await sendUsEmail({
      to: internalRecipients,
      replyTo: booking.businessEmail,
      subject: `[Capelton US Video Meeting] ${booking.date} ${booking.timeLabelCT} — ${booking.companyName} (${booking.bookingId})`,
      text: [
        `New Video Meeting Booked (${booking.bookingId})`,
        `Date & Time: ${booking.date} at ${booking.timeLabelCT} (${booking.durationMinutes} min)`,
        `Meeting Link: ${booking.meetingLink}`,
        `Contact: ${booking.contactName}`,
        `Company: ${booking.companyName}`,
        `Email: ${booking.businessEmail}`,
        booking.phone ? `Client Phone: ${booking.phone}` : "",
        `Delivery Location: ${booking.jobSiteZip}`,
        `Solution of Interest: ${booking.selectedModel}`,
        `Notes: ${booking.notes || "N/A"}`,
      ]
        .filter(Boolean)
        .join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#1d1d1f;">
          <h2 style="color:#00b140;margin-bottom:4px;">New Capelton US Video Meeting Booked</h2>
          <p style="margin-top:0;color:#6e6e73;font-size:13px;">Booking ID: <strong>${escapeHtml(booking.bookingId)}</strong></p>
          <div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:14px;border-radius:12px;margin:16px 0;">
            <p style="margin:4px 0;"><strong>Date &amp; Time:</strong> ${escapeHtml(booking.date)} · ${escapeHtml(booking.timeLabelCT)} (${booking.durationMinutes} min)</p>
            <p style="margin:4px 0;"><strong>Video Link:</strong> <a href="${escapeHtml(booking.meetingLink)}">${escapeHtml(booking.meetingLink)}</a></p>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Contact</td><td style="padding:8px;border-bottom:1px solid #eee;"><strong>${escapeHtml(booking.contactName)}</strong></td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Company</td><td style="padding:8px;border-bottom:1px solid #eee;"><strong>${escapeHtml(booking.companyName)}</strong></td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(booking.businessEmail)}</td></tr>
            ${booking.phone ? `<tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Client Phone</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(booking.phone)}</td></tr>` : ""}
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Delivery Location</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(booking.jobSiteZip)}</td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Solution</td><td style="padding:8px;border-bottom:1px solid #eee;"><strong>${escapeHtml(booking.selectedModel)}</strong></td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #eee;color:#6e6e73;">Notes</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(booking.notes || "N/A")}</td></tr>
          </table>
        </div>
      `,
      attachments: [icsAttachment],
    });

    // 2. Send confirmation + calendar invite to client from sales@capelton.us
    await sendUsEmail({
      to: booking.businessEmail,
      replyTo: smtp.user,
      subject: `Capelton US — Video Meeting Confirmed (${booking.date} · ${booking.timeLabelCT})`,
      text: [
        `Hello ${booking.contactName},`,
        "",
        EXACT_CONFIRMATION_MESSAGE,
        "",
        `Booking Reference: ${booking.bookingId}`,
        `Date & Time: ${booking.date} at ${booking.timeLabelCT}`,
        `Video Meeting Link: ${booking.meetingLink}`,
        `Solution of Interest: ${booking.selectedModel}`,
        "",
        "Need to reschedule or cancel? Visit https://capelton.us/contact and enter your Booking Reference and email, or reply directly to sales@capelton.us.",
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
            <p style="margin:4px 0;"><strong>Booking Reference:</strong> ${escapeHtml(booking.bookingId)}</p>
            <p style="margin:4px 0;"><strong>Date &amp; Time:</strong> ${escapeHtml(booking.date)} · ${escapeHtml(booking.timeLabelCT)}</p>
            <p style="margin:4px 0;"><strong>Video Link:</strong> <a href="${escapeHtml(booking.meetingLink)}">${escapeHtml(booking.meetingLink)}</a></p>
            <p style="margin:4px 0;"><strong>Solution:</strong> ${escapeHtml(booking.selectedModel)}</p>
          </div>
          <p style="font-size:13px;color:#515154;">Need to reschedule or cancel? You can update your booking anytime at <a href="https://capelton.us/contact">capelton.us/contact</a> using your Booking Reference and email, or reply to <a href="mailto:sales@capelton.us">sales@capelton.us</a>.</p>
          <p style="font-size:12px;color:#6e6e73;">CAPELTON LLC · sales@capelton.us</p>
        </div>
      `,
      attachments: [icsAttachment],
    });

    return NextResponse.json(
      {
        success: true,
        bookingId: booking.bookingId,
        date: booking.date,
        timeCT: booking.timeCT,
        timeLabelCT: booking.timeLabelCT,
        meetingLink: booking.meetingLink,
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
 * PATCH /api/meetings — Reschedule an existing booking to a new available CT slot.
 */
export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      bookingId: string;
      businessEmail: string;
      newDate: string;
      newTimeCT: string;
    };

    if (!body.bookingId || !body.businessEmail || !body.newDate || !body.newTimeCT) {
      return NextResponse.json(
        { error: "Booking ID, email, new date, and new Central Time slot are required." },
        { status: 400 }
      );
    }

    const updated = rescheduleBookingRecord(
      body.bookingId,
      body.businessEmail,
      body.newDate,
      body.newTimeCT
    );

    const smtp = getUsSmtpConfig();
    const icsContent = buildMeetingIcs({
      uid: updated.bookingId,
      date: updated.date,
      timeCT: updated.timeCT,
      durationMinutes: updated.durationMinutes,
      summary: `Capelton US Video Consultation (Rescheduled) — ${updated.companyName}`,
      description: `Rescheduled CAPELTON LLC Video Meeting\nReference ID: ${updated.bookingId}\nMeeting Link: ${updated.meetingLink}`,
      location: updated.meetingLink,
      organizerEmail: smtp.user,
      attendeeEmail: updated.businessEmail,
      status: "CONFIRMED",
      sequence: updated.sequence,
    });

    const icsAttachment = {
      filename: `capelton-meeting-${updated.bookingId}.ics`,
      contentType: "text/calendar; charset=utf-8; method=REQUEST",
      content: icsContent,
    };

    const internalRecipients = Array.from(new Set([smtp.marcosEmail, smtp.user]));
    await Promise.all([
      sendUsEmail({
        to: internalRecipients,
        subject: `[Rescheduled] Capelton US Video Meeting (${updated.bookingId}) → ${updated.date} ${updated.timeLabelCT}`,
        text: `Booking ${updated.bookingId} (${updated.companyName}) was rescheduled to ${updated.date} at ${updated.timeLabelCT}. Link: ${updated.meetingLink}`,
        html: `<p>Booking <strong>${escapeHtml(updated.bookingId)}</strong> (${escapeHtml(updated.companyName)}) was rescheduled to <strong>${escapeHtml(updated.date)} · ${escapeHtml(updated.timeLabelCT)}</strong>.</p><p>Link: <a href="${escapeHtml(updated.meetingLink)}">${escapeHtml(updated.meetingLink)}</a></p>`,
        attachments: [icsAttachment],
      }),
      sendUsEmail({
        to: updated.businessEmail,
        replyTo: smtp.user,
        subject: `Capelton US — Video Meeting Rescheduled (${updated.date} · ${updated.timeLabelCT})`,
        text: `Your video meeting (${updated.bookingId}) has been rescheduled to ${updated.date} at ${updated.timeLabelCT}.\nLink: ${updated.meetingLink}`,
        html: `<p>Your Capelton US video meeting (<strong>${escapeHtml(updated.bookingId)}</strong>) has been rescheduled to <strong>${escapeHtml(updated.date)} · ${escapeHtml(updated.timeLabelCT)}</strong>.</p><p>Video Link: <a href="${escapeHtml(updated.meetingLink)}">${escapeHtml(updated.meetingLink)}</a></p>`,
        attachments: [icsAttachment],
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        bookingId: updated.bookingId,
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
            ? "No active booking matched that Reference ID and email."
            : msg,
      },
      { status }
    );
  }
}

/**
 * DELETE /api/meetings — Cancel an existing booking and release the CT slot.
 */
export async function DELETE(request: Request) {
  try {
    const body = (await request.json()) as {
      bookingId: string;
      businessEmail: string;
    };

    if (!body.bookingId || !body.businessEmail) {
      return NextResponse.json(
        { error: "Booking ID and email are required to cancel a meeting." },
        { status: 400 }
      );
    }

    const cancelled = cancelBookingRecord(body.bookingId, body.businessEmail);
    const smtp = getUsSmtpConfig();

    const icsContent = buildMeetingIcs({
      uid: cancelled.bookingId,
      date: cancelled.date,
      timeCT: cancelled.timeCT,
      durationMinutes: cancelled.durationMinutes,
      summary: `CANCELLED: Capelton US Video Consultation — ${cancelled.companyName}`,
      description: `This video meeting (${cancelled.bookingId}) has been cancelled.`,
      location: cancelled.meetingLink,
      organizerEmail: smtp.user,
      attendeeEmail: cancelled.businessEmail,
      status: "CANCELLED",
      sequence: cancelled.sequence,
    });

    const icsAttachment = {
      filename: `capelton-meeting-${cancelled.bookingId}-cancel.ics`,
      contentType: "text/calendar; charset=utf-8; method=CANCEL",
      content: icsContent,
    };

    const internalRecipients = Array.from(new Set([smtp.marcosEmail, smtp.user]));
    await Promise.all([
      sendUsEmail({
        to: internalRecipients,
        subject: `[Cancelled] Capelton US Video Meeting (${cancelled.bookingId})`,
        text: `Booking ${cancelled.bookingId} (${cancelled.companyName}) for ${cancelled.date} at ${cancelled.timeLabelCT} has been cancelled.`,
        html: `<p>Booking <strong>${escapeHtml(cancelled.bookingId)}</strong> (${escapeHtml(cancelled.companyName)}) for ${escapeHtml(cancelled.date)} · ${escapeHtml(cancelled.timeLabelCT)} has been cancelled. The slot is now open.</p>`,
        attachments: [icsAttachment],
      }),
      sendUsEmail({
        to: cancelled.businessEmail,
        replyTo: smtp.user,
        subject: `Capelton US — Video Meeting Cancelled (${cancelled.bookingId})`,
        text: `Your video meeting (${cancelled.bookingId}) scheduled for ${cancelled.date} at ${cancelled.timeLabelCT} has been cancelled. You may book a new time anytime at https://capelton.us/contact or email sales@capelton.us.`,
        html: `<p>Your video meeting (<strong>${escapeHtml(cancelled.bookingId)}</strong>) for ${escapeHtml(cancelled.date)} · ${escapeHtml(cancelled.timeLabelCT)} has been cancelled.</p><p>You may schedule a new slot anytime at <a href="https://capelton.us/contact">capelton.us/contact</a> or contact <a href="mailto:sales@capelton.us">sales@capelton.us</a>.</p>`,
        attachments: [icsAttachment],
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        bookingId: cancelled.bookingId,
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
            ? "No booking matched that Reference ID and email."
            : msg,
      },
      { status: msg === "NOT_FOUND" ? 404 : 500 }
    );
  }
}
