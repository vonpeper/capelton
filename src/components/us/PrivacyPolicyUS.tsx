"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail, Lock, FileText, SlidersHorizontal, Calendar, EyeOff } from "lucide-react";
import NavbarUS from "@/components/us/NavbarUS";
import FooterUS from "@/components/us/FooterUS";
import { SITE_US_CONFIG } from "@/config/site-us";

export default function PrivacyPolicyUS() {
  const lastUpdated = "December 2026";

  const openCookieSettings = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("capelton:open-cookie-settings"));
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] font-kanit antialiased flex flex-col justify-between">
      <NavbarUS />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 hover:text-capelton-green transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Capelton US Home</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="border-b border-neutral-200 pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-capelton-green/10 border border-capelton-green/20 text-xs font-bold text-capelton-green mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{SITE_US_CONFIG.legalName} · Legal &amp; Privacy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black mb-3">
            Privacy Policy &amp; Cookie Notice
          </h1>
          <p className="text-sm text-neutral-500">
            {SITE_US_CONFIG.legalName} · Last Updated: {lastUpdated}
          </p>
        </div>

        {/* Policy Body */}
        <div className="space-y-10 text-neutral-700 leading-relaxed text-sm sm:text-base">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black flex items-center gap-2">
              <FileText className="w-4 h-4 text-capelton-green" />
              <span>1. Overview &amp; Scope</span>
            </h2>
            <p>
              This Privacy Policy explains how <strong>{SITE_US_CONFIG.legalName}</strong> (&ldquo;Capelton US,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects, uses, safeguards, and processes personal and commercial information collected through{" "}
              <a href="https://capelton.us" className="text-capelton-green hover:underline">
                https://capelton.us
              </a>
              , our Request for Quote (RFQ) email workflow, and our Central Time (CT) Google Calendar and Google Meet consultation scheduling service.
            </p>
            <p>
              {SITE_US_CONFIG.legalName} serves commercial, industrial, and institutional customers with an initial commercial focus in Texas.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black flex items-center gap-2">
              <Lock className="w-4 h-4 text-capelton-green" />
              <span>2. Information We Collect</span>
            </h2>
            <p>
              We collect only the business and project information you voluntarily provide when submitting an inquiry, booking a video meeting, or emailing{" "}
              <a href={`mailto:${SITE_US_CONFIG.email}`} className="text-capelton-green hover:underline">
                {SITE_US_CONFIG.email}
              </a>
              :
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm text-neutral-600">
              <li>
                <strong>Business Contact Details:</strong> Your name, role, company or organization name, and corporate email address.
              </li>
              <li>
                <strong>Project &amp; Delivery Details:</strong> Target delivery city or ZIP code, selected mobile office, portable booth, or Custom Builds / Custom Design scope, and optional layout or timeline notes.
              </li>
              <li>
                <strong>Project Reference &amp; Video Meeting Data:</strong> Unique Project Reference Number (<code>CAP-US-YYYYMM-XXXX</code>), selected Central Time (CT) appointment date/time, Google Meet conference link, and secure self-service reschedule/cancellation token.
              </li>
              <li>
                <strong>Non-PII Campaign Attribution &amp; Analytics:</strong> URL campaign parameters (UTM tags and GCLID) and aggregate site metrics processed strictly in accordance with your Google Consent Mode v2 selections.
              </li>
            </ul>
          </section>

          {/* Section 3: Google Calendar, Google Meet & Corporate @capelton.us Mailboxes */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black flex items-center gap-2">
              <Calendar className="w-4 h-4 text-capelton-green" />
              <span>3. Google Calendar, Google Meet &amp; Corporate @capelton.us Mailboxes</span>
            </h2>
            <p>
              When you choose <strong>Schedule Video Meeting</strong> or submit an email RFQ, your inquiry is processed through the following authorized business tools:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm text-neutral-600">
              <li>
                <strong>Google Calendar &amp; Google Meet:</strong> Confirmed appointments are created on our dedicated sales calendar (<code>CAPELTON US | Sales &amp; Meetings</code>) with an automatically generated Google Meet video link, inviting you and our commercial specialist, with automated booking confirmation and 30-minute prior reminders.
              </li>
              <li>
                <strong>Corporate <code>@capelton.us</code> Mailboxes:</strong> Incoming RFQs, quotes, and appointment notifications are routed through Microsoft 365 corporate mailboxes under <code>@capelton.us</code> (including our commercial specialist and shared sales desk backup at <code>sales@capelton.us</code>, as well as internal design, production, and finance desks only when needed to prepare your quote or fulfill an order).
              </li>
              <li>
                <strong>Self-Service Rescheduling &amp; Cancellation:</strong> Meeting confirmations include a unique Project Reference Number and secure management token so you may reschedule or cancel your appointment and automatically update the Google Calendar event.
              </li>
            </ul>
          </section>

          {/* Section 4: Strict Internal Calendar & Notes Privacy */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black flex items-center gap-2">
              <EyeOff className="w-4 h-4 text-capelton-green" />
              <span>4. Separation of Internal Calendars &amp; Prospect Privacy</span>
            </h2>
            <p>
              {SITE_US_CONFIG.legalName} maintains strict separation between internal operational records and prospect-facing calendar invitations:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm text-neutral-600">
              <li>
                <strong>Free/Busy Availability Only:</strong> When our booking interface checks live availability, it reads only anonymous busy/free time windows — no other client names, internal meetings, or calendar event details are ever visible to website visitors.
              </li>
              <li>
                <strong>Clean Calendar Invitations:</strong> Prospect calendar invitations include strictly the details you submitted on the form plus your Project Reference Number. Internal cost estimates, internal team schedules, and unconfirmed production or delivery dates are never exposed in prospect invitations.
              </li>
              <li>
                <strong>Guest Privacy:</strong> Calendar invitations restrict guest list visibility and modification rights to protect participant confidentiality.
              </li>
            </ul>
          </section>

          {/* Section 5: Cookies, Google Consent Mode v2 & PII-Free Ads Attribution */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black">
              5. Cookies, Google Consent Mode v2 &amp; PII-Free Google Ads Attribution
            </h2>
            <p>
              {SITE_US_CONFIG.legalName} implements <strong>Google Consent Mode v2</strong>. By default, non-essential analytics and advertising storage signals (<code>analytics_storage</code>, <code>ad_storage</code>, <code>ad_user_data</code>, and <code>ad_personalization</code>) remain set to <strong>denied</strong> until you accept or customize your preferences via our Cookie Preferences banner.
            </p>
            <p>
              To measure advertising effectiveness responsibly without exposing personal data, our conversion events (<code>us_rfq_email_submitted</code> and <code>us_video_meeting_booked</code>) are dispatched <strong>only after confirmation</strong> and contain strictly non-personal fields (selected solution, delivery region, Project Reference Number, and UTM/GCLID campaign parameters). Your name, corporate email address, and company name are <strong>never</strong> transmitted to Google Tag Manager, Google Analytics, or Google Ads.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={openCookieSettings}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-white bg-black hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-capelton-green" />
                <span>Manage Cookie Preferences</span>
              </button>
            </div>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black">6. Data Security, Retention &amp; Third-Party Sharing</h2>
            <p>
              We do not sell, rent, or trade your personal or commercial information. Information is shared only with vetted enterprise service providers required to operate our communications, scheduling, and delivery workflows (Microsoft 365 for <code>@capelton.us</code> email, Google Workspace for Google Calendar &amp; Google Meet, and commercial freight carriers when coordinating Texas delivery). All web and form traffic is protected via TLS/HTTPS encryption.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black">7. Your Rights &amp; Data Requests</h2>
            <p>
              You may request access to, correction of, or deletion of your commercial contact records or scheduled meeting records at any time by emailing{" "}
              <a
                href={`mailto:${SITE_US_CONFIG.email}`}
                className="text-capelton-green hover:underline font-semibold"
              >
                {SITE_US_CONFIG.email}
              </a>
              .
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-3 bg-neutral-50 border border-neutral-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-black">8. Contact Information</h2>
            <p className="text-sm text-neutral-600">
              For privacy inquiries, data deletion requests, or commercial questions, contact {SITE_US_CONFIG.legalName} via email:
            </p>
            <div className="pt-2 space-y-2 text-sm">
              <div className="font-semibold text-black">{SITE_US_CONFIG.legalName}</div>
              <div className="text-xs text-neutral-500">Dallas, Texas · United States</div>
              <div className="flex items-center gap-2 text-neutral-700">
                <Mail className="w-4 h-4 text-capelton-green" />
                <a
                  href={`mailto:${SITE_US_CONFIG.email}`}
                  className="hover:text-capelton-green transition-colors font-semibold"
                >
                  {SITE_US_CONFIG.email}
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <FooterUS />
    </div>
  );
}
