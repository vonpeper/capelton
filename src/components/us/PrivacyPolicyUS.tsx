"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail, Lock, FileText, SlidersHorizontal } from "lucide-react";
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
              , our Request for Quote (RFQ) email workflow, and our Central Time (CT) video meeting scheduling service.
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
              We collect only the information you submit when requesting a quote via email, booking a video meeting, or emailing{" "}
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
                <strong>Project &amp; Delivery Details:</strong> Target delivery city or ZIP code, selected mobile office or portable booth solution, and optional layout or timeline notes.
              </li>
              <li>
                <strong>Video Meeting Scheduling Data:</strong> Selected Central Time (CT) date and time slot, booking reference ID, and calendar invitation details (including rescheduling or cancellation updates).
              </li>
              <li>
                <strong>Non-PII Campaign Attribution &amp; Analytics:</strong> Standard URL parameters (UTM tags and GCLID) and aggregate site usage metrics processed in accordance with your Google Consent Mode v2 selections.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-capelton-green" />
              <span>3. How We Use Your Information</span>
            </h2>
            <ul className="list-disc pl-6 space-y-1.5 text-sm text-neutral-600">
              <li>Delivering formal quotes, published PDF spec sheets, and layout proposals via our official Microsoft 365 commercial mailbox ({SITE_US_CONFIG.email}).</li>
              <li>Scheduling, rescheduling, or cancelling Google Meet video consultations in Central Time (CT) and preventing overlapping reservations.</li>
              <li>Coordinating transport and jobsite delivery across Texas.</li>
              <li>Measuring website performance and advertising campaign effectiveness without transmitting personal identifiers (PII) to analytics or ad tags.</li>
            </ul>
            <p className="text-xs text-neutral-500 italic mt-2">
              We do not sell, rent, or trade your personal or commercial contact information to third parties.
            </p>
          </section>

          {/* Section 4: Cookies & Google Consent Mode v2 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black">4. Cookies &amp; Google Consent Mode v2</h2>
            <p>
              {SITE_US_CONFIG.legalName} implements <strong>Google Consent Mode v2</strong>. By default, non-essential analytics and advertising storage signals (<code>analytics_storage</code>, <code>ad_storage</code>, <code>ad_user_data</code>, and <code>ad_personalization</code>) remain set to <strong>denied</strong> until you accept or customize your preferences via our Cookie Preferences banner.
            </p>
            <p>
              All conversion events dispatched to Google Tag Manager (such as <code>us_rfq_email_submitted</code> and <code>us_video_meeting_booked</code>) are strictly <strong>PII-free</strong> — your name, company name, and email address are never sent to Google Tag Manager or Google Analytics.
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

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black">5. Service Providers &amp; Data Protection</h2>
            <p>
              We use reputable enterprise service providers solely to operate our commercial communications and scheduling infrastructure, including Microsoft 365 (for {SITE_US_CONFIG.email} email transmission), Google Workspace / Google Meet (for scheduled video consultations), and commercial freight carriers when coordinating delivery. All website and form communications are protected via TLS/HTTPS encryption.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-black">6. Your Rights &amp; Data Requests</h2>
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

          {/* Section 7 */}
          <section className="space-y-3 bg-neutral-50 border border-neutral-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-black">7. Contact Information</h2>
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
