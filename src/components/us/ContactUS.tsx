"use client";

import React from "react";
import {
  Mail,
  Clock,
  Truck,
  Video,
  MapPin,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import NavbarUS from "@/components/us/NavbarUS";
import FooterUS from "@/components/us/FooterUS";
import RFQForm from "@/components/us/RFQForm";
import { SITE_US_CONFIG } from "@/config/site-us";
import { USAFlag } from "@/components/CountryFlags";

export default function ContactUS() {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] flex flex-col">
      <NavbarUS />

      <main className="flex-grow pt-24 sm:pt-28 pb-16">
        {/* Header Hero */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center pt-8 pb-10 sm:pb-12">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>{SITE_US_CONFIG.legalName} // TEXAS COMMERCIAL DESK</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1] mb-4 max-w-4xl mx-auto">
              Request a Quote or Schedule a Video Meeting.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-[#6e6e73] max-w-2xl mx-auto font-normal leading-relaxed">
              Submit your project requirements via email to our commercial team or book a Central Time (CT) video consultation directly in the form below.
            </p>
          </FadeIn>
        </section>

        {/* Contact Information & RFQ Form Grid */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Direct Operations Details (Email + Video Meeting, zero phone numbers) */}
            <div className="lg:col-span-5 space-y-6">
              <FadeIn direction="up">
                <div className="bg-[#fafafa] rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-xs space-y-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-3 py-1 rounded-full inline-block mb-3">
                      PRIMARY US COMMERCIAL CHANNELS
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight mb-2">
                      {SITE_US_CONFIG.legalName} — Texas Desk
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                      Our team manages official pricing quotes, technical spec sheet packages, production scheduling, and Texas delivery logistics via email and scheduled video meetings.
                    </p>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm">
                    {/* Official Sales Email */}
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-black/[0.04]">
                      <div className="w-9 h-9 rounded-xl bg-capelton-green/10 text-capelton-green flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase text-neutral-400 block">
                          Official Commercial Email
                        </span>
                        <a
                          href={`mailto:${SITE_US_CONFIG.email}`}
                          className="font-bold text-base text-black hover:text-capelton-green transition-colors"
                        >
                          {SITE_US_CONFIG.email}
                        </a>
                        <span className="text-[11px] text-[#6e6e73] block mt-0.5">
                          RFQs, technical spec sheets, and custom build proposals
                        </span>
                      </div>
                    </div>

                    {/* Video Consultation */}
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-black/[0.04]">
                      <div className="w-9 h-9 rounded-xl bg-capelton-green/10 text-capelton-green flex items-center justify-center shrink-0">
                        <Video className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase text-neutral-400 block">
                          Video Consultation (Google Meet)
                        </span>
                        <span className="font-bold text-black block">
                          Available Directly in the RFQ Form
                        </span>
                        <span className="text-[11px] text-[#6e6e73] block mt-0.5">
                          Choose &ldquo;Schedule Video Meeting&rdquo; to select an available Central Time (CT) slot.
                        </span>
                      </div>
                    </div>

                    {/* Operating Hours */}
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-black/[0.04]">
                      <div className="w-9 h-9 rounded-xl bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase text-neutral-400 block">
                          Commercial Hours (Central Time · CT)
                        </span>
                        <span className="font-bold text-black block">
                          Monday – Friday: 9:00 AM – 5:00 PM CT
                        </span>
                        <span className="text-xs text-[#6e6e73] block">
                          Email inquiries answered within 1 business day
                        </span>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-black/[0.04]">
                      <div className="w-9 h-9 rounded-xl bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase text-neutral-400 block">
                          US Commercial Operations
                        </span>
                        <span className="font-bold text-black block">
                          Dallas, Texas · United States
                        </span>
                        <span className="text-xs text-[#6e6e73] block">
                          {SITE_US_CONFIG.legalName}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Texas Delivery Coverage Notice */}
                <div className="bg-[#fafafa] rounded-3xl p-6 sm:p-7 border border-black/[0.06] shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black">
                    <Truck className="w-4 h-4 text-capelton-green" />
                    <span>Texas Delivery Coordination</span>
                  </div>
                  <p className="text-xs text-[#6e6e73] leading-relaxed">
                    {SITE_US_CONFIG.legalName} currently focuses commercial sales and coordinated jobsite delivery across Texas — including Dallas-Fort Worth, Houston, Austin, San Antonio, El Paso, and West Texas industrial corridors.
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs text-neutral-700">
                    <USAFlag className="w-4 h-2.5" />
                    <span className="font-semibold">Initial Commercial Focus: Texas</span>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Column: Dual-Channel Enterprise RFQ Form */}
            <div className="lg:col-span-7">
              <FadeIn direction="up" delay={80}>
                <RFQForm selectedModelCode="8×20 ft Mobile Office" embedded />
              </FadeIn>
            </div>
          </div>
        </section>
      </main>

      <FooterUS />
    </div>
  );
}
