"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  HardHat,
  ShieldCheck,
  CheckCircle2,
  Mail,
  ArrowRight,
  ExternalLink,
  Building2,
  MapPin,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import NavbarUS from "@/components/us/NavbarUS";
import FooterUS from "@/components/us/FooterUS";
import { SITE_US_CONFIG } from "@/config/site-us";
import { MexicoFlag } from "@/components/CountryFlags";

const highlights = [
  {
    value: "Direct Factory",
    label: "In-House Manufacturing",
    sub: "Modular steel structures built directly in our own production facilities with consistent quality controls.",
  },
  {
    value: "Standard & Custom",
    label: "Modular Configurations",
    sub: "8×20 ft & 8×28 ft mobile offices, 8×8 ft portable booths, and custom modular layouts.",
  },
  {
    value: "Texas Focus",
    label: "Initial US Commercial Market",
    sub: "Dedicated sales coordination, technical submittals, and delivery planning focused on Texas operations.",
  },
];

const pillars = [
  {
    icon: Compass,
    number: "01",
    title: "We Understand Your Operation",
    subtitle: "Built for buyers, site teams, and real field environments.",
    description:
      "We design workspaces around how teams operate day to day: practical workstation layouts, durable SPC rigid core flooring, pre-wired 120V AC / 60 Hz electrical receptacles, and standard Air Conditioning Systems.",
    points: [
      "Practical spacing for desk work, plan review, and team coordination",
      "15 mm (0.59\") black melamine-faced MDF workstations",
      "Air Conditioning System included (heating available upon request)",
      "Aluminum awning windows (offices) and sliding windows (portable booth)",
    ],
  },
  {
    icon: HardHat,
    number: "02",
    title: "We Build with Purpose",
    subtitle: "Durable materials and consistent manufacturing processes.",
    description:
      "Capelton units are built with steel structural framing, 3\" pre-painted steel wall panels, and commercial interior finishes designed for everyday jobsite and industrial use.",
    points: [
      "Steel structural framing with welded chassis and floor frame",
      "3\" pre-painted steel wall panels with gloss white interior",
      "SPC rigid core flooring for easy jobsite maintenance",
      "Factory-finished interiors ready for utility hookup on site",
    ],
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "We Stand Behind Every Unit We Deliver",
    subtitle: "Direct manufacturer accountability and responsive support.",
    description:
      "Because we manufacture our own units, we provide clear technical specifications, direct structural warranty coverage, and responsive communication through our US team.",
    points: [
      "3-year warranty on structural welds; 1-year warranty on suspension & installations",
      "Direct communication via sales@capelton.us or scheduled video meetings",
      "Transparent PDF specification sheets for project review",
      "Coordinated delivery planning for projects across Texas",
    ],
  },
];

export default function AboutUsUS() {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] flex flex-col">
      <NavbarUS />

      <main className="flex-grow pt-24 sm:pt-28 pb-16">
        {/* Header Hero */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center pt-8 pb-12 sm:pb-16">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>CAPELTON LLC // TEXAS COMMERCIAL FOCUS</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1] mb-4 max-w-4xl mx-auto">
              About Capelton US: Workspaces Built for Real Operations.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-[#6e6e73] max-w-2xl mx-auto font-normal leading-relaxed">
              We design and manufacture commercial-grade mobile offices, portable booths, and custom modular spaces with an initial commercial focus in Texas.
            </p>
          </FadeIn>
        </section>

        {/* Highlights Grid */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {highlights.map((s, idx) => (
                <div
                  key={idx}
                  className="bg-[#fafafa] rounded-2xl p-6 sm:p-7 border border-black/[0.06] hover:border-black/20 hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-2xl sm:text-3xl font-bold tracking-tight text-black block mb-2">
                      {s.value}
                    </span>
                    <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-capelton-green mb-2">
                      {s.label}
                    </h3>
                  </div>
                  <p className="text-xs text-[#6e6e73] leading-relaxed pt-2 border-t border-black/[0.04]">
                    {s.sub}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Core Philosophy Banner */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="bg-neutral-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
              <div className="max-w-3xl">
                <span className="text-xs font-bold uppercase tracking-wider text-capelton-green block mb-2">
                  OUR CORE PHILOSOPHY
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4 text-white">
                  &ldquo;Standardize what works. Customize what matters.&rdquo;
                </h2>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-6">
                  We standardize proven core elements — steel structural framing, 3&quot; pre-painted steel wall panels, aluminum doors and windows, and SPC rigid core flooring — so every workspace is practical and consistent.
                </p>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  Where we adapt is where your workflow needs it: Open Plan vs. Private Office layouts, integrated restrooms, additional equipment options, and custom project configurations.
                </p>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Narrative: Who We Are */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-semibold text-capelton-green uppercase tracking-wider block">
                  WHO WE ARE
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-black tracking-tight leading-tight">
                  CAPELTON LLC in the United States
                </h2>
                <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                  <strong>{SITE_US_CONFIG.legalName}</strong> is the US commercial entity bringing Capelton&apos;s factory-built mobile offices, portable booths, and custom modular solutions to contractors, industrial sites, and commercial operations.
                </p>
                <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                  With our initial commercial focus in Texas, our team coordinates project specifications, quotes, production scheduling, and delivery directly from factory to jobsite.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-neutral-800">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green" />
                    <span>Direct Factory Manufacturing</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green" />
                    <span>Texas Commercial Focus</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green" />
                    <span>Email &amp; Video Consultations</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-[#fafafa] rounded-2xl p-6 sm:p-8 border border-black/[0.06] shadow-2xs">
                  <h3 className="text-base sm:text-lg font-bold text-black mb-3">
                    US Commercial Operations
                  </h3>
                  <p className="text-xs text-[#6e6e73] leading-relaxed mb-4">
                    Reach our team directly via email or book a scheduled video meeting in Central Time (CT) to review configurations, lead times, and delivery logistics in Texas.
                  </p>
                  <div className="space-y-2.5 text-xs text-neutral-800 border-t border-black/[0.06] pt-4">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-capelton-green" />
                      <a href={`mailto:${SITE_US_CONFIG.email}`} className="hover:text-capelton-green font-semibold">
                        Official Email: {SITE_US_CONFIG.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-capelton-green" />
                      <span>Initial Commercial Market: Texas, USA</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-capelton-green" />
                      <span>Legal Entity: {SITE_US_CONFIG.legalName}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* The 3 Pillars */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-semibold text-capelton-green uppercase tracking-wider block mb-2">
                OUR APPROACH
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-black tracking-tight mb-3">
                Built Around Your Operation
              </h2>
              <p className="text-sm text-[#6e6e73]">
                The three core commitments behind every mobile workspace we design and build.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-6 sm:p-8 border border-black/[0.06] hover:border-black/20 hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-capelton-green/10 text-capelton-green flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono font-bold text-neutral-400">
                          PILLAR {pillar.number}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-black tracking-tight mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-capelton-green font-semibold mb-3">
                        {pillar.subtitle}
                      </p>
                      <p className="text-xs text-[#6e6e73] leading-relaxed mb-6">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-black/[0.05] space-y-2">
                      {pillar.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2 text-xs text-neutral-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </section>

        {/* Commercial Transparency Note */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
          <FadeIn direction="up">
            <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-6 sm:p-8 text-neutral-800">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
                    <span className="w-2 h-2 rounded-full bg-amber-600" />
                    <span>Commercial Transparency &amp; Manufacturing Background</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {SITE_US_CONFIG.legalName} serves US customers with an initial commercial focus in Texas. Our manufacturing operations and historical project portfolio originate from our parent manufacturing facilities in Mexico, which you can also explore at Capelton México.
                  </p>
                </div>

                <a
                  href="https://capeltonmexico.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-xl text-xs font-bold text-black bg-white hover:bg-neutral-50 border border-amber-300 shadow-2xs flex items-center gap-2 shrink-0 whitespace-nowrap transition-colors"
                >
                  <MexicoFlag className="w-4 h-2.5" />
                  <span>Visit Capelton México</span>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
                </a>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Bottom CTA Banner */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-black text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl text-center md:text-left z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-capelton-green">
                READY TO CONFIGURE YOUR WORKSPACE?
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Request a Quote for Your Next Project
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Submit your project details by email or schedule a video meeting in Central Time (CT) with our team.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 z-10 shrink-0">
              <Link
                href="/how-we-build"
                className="py-3 px-5 rounded-full text-xs font-bold text-neutral-900 bg-white hover:bg-neutral-100 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <span>Explore How We Build</span>
                <ArrowRight className="w-3.5 h-3.5 text-capelton-green" />
              </Link>

              <Link
                href="/contact"
                className="py-3 px-6 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-[#009435] transition-colors flex items-center gap-2 whitespace-nowrap shadow-sm"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <FooterUS />
    </div>
  );
}
