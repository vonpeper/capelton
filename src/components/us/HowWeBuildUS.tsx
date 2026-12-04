"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  FileDown,
  ArrowRight,
  ThermometerSnowflake,
  Truck,
  Mail,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import NavbarUS from "@/components/us/NavbarUS";
import FooterUS from "@/components/us/FooterUS";
import { SITE_US_CONFIG } from "@/config/site-us";
import { trackUsPdfDownload } from "@/lib/gtm";

interface PerspectiveStage {
  id: "exterior" | "walls" | "interior";
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  caption: string;
  features: {
    title: string;
    spec: string;
    description: string;
  }[];
}

const PERSPECTIVES: PerspectiveStage[] = [
  {
    id: "exterior",
    tabLabel: "1. Exterior & Structural Chassis",
    badge: "STRUCTURAL ENVELOPE",
    title: "Built for Transport, Setup & Daily Jobsite Use",
    description:
      "Capelton units are built around steel structural framing, single road axles on mobile offices, steel access stairs with slip-resistant tread plate, and steel leveling stands for practical field setup.",
    image: "/images/models/cm8m.webp?v=2027",
    caption: "8×28 ft Mobile Office · Exterior & Structural Architecture",
    features: [
      {
        title: "Steel Structural Framing",
        spec: "Welded steel chassis, floor frame & trailer tongue",
        description:
          "Engineered steel perimeter framing and floor structure backed by a 3-year warranty on structural welds.",
      },
      {
        title: "Single Axle & Trailer Hardware",
        spec: "Single road axle, manual tongue jack & trailer marker lights",
        description:
          "Equipped with road marker lighting, manual tongue jack, and suspension components backed by a 1-year warranty.",
      },
      {
        title: "Steel Access Stairs & Leveling Stands",
        spec: "4 steel leveling stands (8×20 ft) · 6 stands (8×28 ft)",
        description:
          "Includes slip-resistant tread plate steel access stairs and heavy steel leveling stands for stable field positioning.",
      },
      {
        title: "Aluminum Entry Door",
        spec: "1 Aluminum Entry Door (Optional Door Closers)",
        description:
          "Commercial aluminum entry door designed for regular crew access, with optional door closers available upon request.",
      },
    ],
  },
  {
    id: "walls",
    tabLabel: "2. 3\" Insulated Wall Panels",
    badge: "THERMAL WALL PANELS",
    title: "3\" Pre-Painted Steel Wall Panels & Practical Fenestration",
    description:
      "Every mobile office and portable booth is built with 3\" pre-painted steel wall panels (gloss white interior finish), aluminum windows matched to the unit type, and an integrated Air Conditioning System.",
    image: "/images/models/cm8m/perspectiva_clima_2027.webp?v=2027",
    caption: "3\" Pre-Painted Steel Wall Panels & Air Conditioning System",
    features: [
      {
        title: "3\" Pre-Painted Steel Wall Panels",
        spec: "Gloss white pre-painted steel interior & exterior",
        description:
          "Insulated 3-inch steel wall panels offer durability, easy cleaning, and improved indoor comfort during active site operations.",
      },
      {
        title: "Aluminum Windows Matched by Unit",
        spec: "2 Aluminum Awning Windows (Offices) · 3 Aluminum Sliding Windows (Booth)",
        description:
          "Mobile offices include 2 aluminum awning windows, while the 8×8 ft Portable Booth includes 3 aluminum sliding windows for perimeter visibility.",
      },
      {
        title: "Air Conditioning System",
        spec: "1 unit (Open layouts / Booth) · 2 units (Private Office layouts)",
        description:
          "Factory-installed Air Conditioning System included as standard, with heating available upon request for seasonal operations.",
      },
      {
        title: "Low-Maintenance Commercial Finishes",
        spec: "Gloss white walls & commercial hardware",
        description:
          "Clean, bright interior wall surfaces built to withstand daily commercial and construction site routines.",
      },
    ],
  },
  {
    id: "interior",
    tabLabel: "3. Turnkey Interior Fit-Out",
    badge: "WORK-READY INTERIOR",
    title: "Workstation Layouts Ready for Immediate Operation",
    description:
      "From Open Plan setups to Private Office and Restroom layouts, interiors arrive finished with melamine workstations, SPC rigid core flooring, LED fixtures, and 120V AC / 60 Hz receptacles.",
    image: "/images/models/cm8m/planta_3d_privado_bano_2027.webp?v=2027",
    caption: "8×28 ft Mobile Office · Private Office w/ Restroom Floor Plan",
    features: [
      {
        title: "Built-In Melamine Workstations",
        spec: "15 mm (0.59\") Black Melamine-Faced MDF",
        description:
          "4 built-in workstations on 8×20 ft and 8×28 ft mobile offices, and 1 built-in workstation on the 8×8 ft portable booth.",
      },
      {
        title: "SPC Rigid Core Flooring",
        spec: "Commercial-grade SPC rigid core finish",
        description:
          "Durable, easy-to-clean flooring suited for everyday jobsite boot traffic and commercial office chairs.",
      },
      {
        title: "Electrical & LED Lighting",
        spec: "120V AC / 60 Hz Receptacles · 2 to 6 LED Fixtures",
        description:
          "Pre-wired 120V AC / 60 Hz receptacles and LED lighting (5 fixtures on 8×20 ft, 6 on 8×28 ft, 2 on 8×8 ft), backed by a 1-year warranty.",
      },
      {
        title: "Optional Equipment Upgrades",
        spec: "Upholstered fabric chairs, door closers & voice/data outlets",
        description:
          "Configure units with upholstered fabric chairs, door closers, voice & data outlets, and heating upon request.",
      },
    ],
  },
];

const MODEL_SPEC_SHEETS = [
  {
    title: "8×20 ft Mobile Office",
    dimensions: "20'-0\" L × 8'-0\" W × 11'-1\" H · 146 sq. ft. usable",
    capacity: "4–6 people · 4 Workstations · 2 Awning Windows",
    idealFor: "Field project supervision, contractor site office, and daily coordination",
    pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Open.pdf",
    modelSlug: "8x20-mobile-office",
  },
  {
    title: "8×28 ft Mobile Office",
    dimensions: "28'-0\" L × 8'-0\" W × 11'-3\" H · 206 sq. ft. usable",
    capacity: "6–8 people · 4 Workstations · 2 Awning Windows",
    idealFor: "Expanded site headquarters, private executive office, and restroom options",
    pdfUrl: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Open.pdf",
    modelSlug: "8x28-mobile-office",
  },
  {
    title: "8×8 ft Portable Booth",
    dimensions: "8'-0\" L × 8'-0\" W × 8'-6\" H · 56 sq. ft. usable",
    capacity: "2 people · 1 Workstation · 3 Sliding Windows",
    idealFor: "Security / surveillance, reception, access control, ticketing, and supervision",
    pdfUrl: "/fichas-tecnicas/CAP-US-Portable-Booth-8x8.pdf",
    modelSlug: "8x8-portable-booth",
  },
];

export default function HowWeBuildUS() {
  const [activeTab, setActiveTab] = useState<"exterior" | "walls" | "interior">("exterior");
  const currentPerspective = PERSPECTIVES.find((p) => p.id === activeTab) || PERSPECTIVES[0];

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] flex flex-col">
      <NavbarUS />

      <main className="flex-grow pt-24 sm:pt-28 pb-16">
        {/* Header Hero */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center pt-8 pb-12 sm:pb-16">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>TECHNICAL ARCHITECTURE &amp; BUILD ANATOMY</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1] mb-4 max-w-4xl mx-auto">
              How We Build: Engineered for Real Jobsite Durability.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-[#6e6e73] max-w-2xl mx-auto font-normal leading-relaxed">
              Explore the steel structural framing, 3&quot; pre-painted steel wall panels, and commercial interior fit-out specified across our US product sheets.
            </p>
          </FadeIn>
        </section>

        {/* 3 Perspectives Interactive Viewer */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-1.5 bg-neutral-100/80 rounded-2xl max-w-2xl mx-auto mb-10 border border-black/[0.04]">
              {PERSPECTIVES.map((stage) => {
                const isActive = activeTab === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveTab(stage.id)}
                    className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-white text-black shadow-sm"
                        : "text-neutral-600 hover:text-black hover:bg-white/50"
                    }`}
                  >
                    {stage.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#fafafa] rounded-3xl p-6 sm:p-10 lg:p-12 border border-black/[0.06] shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 flex flex-col items-center">
                  <div className="relative w-full h-[260px] sm:h-[340px] md:h-[400px] rounded-2xl bg-white border border-black/[0.04] p-4 flex items-center justify-center overflow-hidden shadow-xs">
                    <Image
                      src={currentPerspective.image}
                      alt={currentPerspective.title}
                      width={650}
                      height={420}
                      priority
                      className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-all duration-300"
                    />
                  </div>
                  <p className="text-xs text-neutral-400 mt-3 font-mono text-center">
                    {currentPerspective.caption}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-3 py-1 rounded-full inline-block mb-3">
                      {currentPerspective.badge}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight leading-snug mb-3">
                      {currentPerspective.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                      {currentPerspective.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {currentPerspective.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-xl p-4 border border-black/[0.05] shadow-2xs"
                      >
                        <div className="flex items-start gap-2 mb-1.5">
                          <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                          <h3 className="text-xs sm:text-sm font-bold text-black leading-tight">
                            {feat.title}
                          </h3>
                        </div>
                        <span className="text-[11px] font-mono text-neutral-400 block mb-1">
                          {feat.spec}
                        </span>
                        <p className="text-xs text-[#6e6e73] leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Practical Build Value */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-semibold text-capelton-green uppercase tracking-wider block mb-2">
                PRACTICAL VALUE &amp; FIELD DURABILITY
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-black tracking-tight mb-3">
                Built for Dependable Daily Operations
              </h2>
              <p className="text-sm text-[#6e6e73]">
                Thoughtful construction details designed to simplify setup, support comfortable daily workflows, and reduce maintenance downtime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-2xs">
                <div className="w-10 h-10 rounded-full bg-capelton-green/10 text-capelton-green flex items-center justify-center mb-4">
                  <ThermometerSnowflake className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-2">
                  Insulated Comfort &amp; Climate Control
                </h3>
                <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed mb-3">
                  3&quot; pre-painted steel wall panels paired with a standard Air Conditioning System (heating available upon request) support comfortable working environments across changing Texas weather.
                </p>
                <span className="text-[11px] font-semibold text-capelton-green">
                  ✓ 3&quot; Pre-Painted Steel Wall Panels
                </span>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-2xs">
                <div className="w-10 h-10 rounded-full bg-capelton-green/10 text-capelton-green flex items-center justify-center mb-4">
                  <Truck className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-2">
                  Practical Site Mobilization
                </h3>
                <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed mb-3">
                  Steel structural framing, single road axle, manual tongue jack, and steel leveling stands allow straightforward transport and site setup for active projects.
                </p>
                <span className="text-[11px] font-semibold text-capelton-green">
                  ✓ Steel Leveling Stands Included
                </span>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-2xs">
                <div className="w-10 h-10 rounded-full bg-capelton-green/10 text-capelton-green flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-2">
                  Direct Manufacturer Warranty
                </h3>
                <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed mb-3">
                  Backed by our 3-year warranty on structural welds and 1-year warranty on suspension components and electrical/plumbing installations as documented in our official spec sheets.
                </p>
                <span className="text-[11px] font-semibold text-capelton-green">
                  ✓ Direct factory accountability
                </span>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Official Model Spec Sheets */}
        <section id="spec-sheets" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16 scroll-mt-24">
          <FadeIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-black/[0.06]">
              <div>
                <span className="text-xs font-semibold text-capelton-green uppercase tracking-wider block mb-1">
                  OFFICIAL TECHNICAL SUBMITTALS
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
                  Download Product Specification Sheets
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#6e6e73] max-w-md">
                Official US PDF specification sheets detailing imperial dimensions, equipment counts, materials, and warranty coverage.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MODEL_SPEC_SHEETS.map((item) => (
                <div
                  key={item.modelSlug}
                  className="bg-[#fafafa] rounded-2xl p-6 border border-black/[0.06] hover:border-black/20 hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-mono text-neutral-500 block mb-2">
                      {item.dimensions}
                    </span>

                    <h3 className="text-base font-bold text-black mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-capelton-green font-semibold mb-2">
                      {item.capacity}
                    </p>
                    <p className="text-xs text-[#6e6e73] mb-4 leading-relaxed">
                      {item.idealFor}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackUsPdfDownload(item.pdfUrl, item.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-black hover:text-capelton-green transition-colors py-1.5 px-3 rounded-lg hover:bg-black/5"
                    >
                      <FileDown className="w-3.5 h-3.5 text-capelton-green" />
                      <span>Download PDF</span>
                    </a>

                    <Link
                      href={`/models/${item.modelSlug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
                    >
                      <span>View Model</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Bottom CTA Banner (Zero Phone / Request a Quote + Email) */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-black text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl text-center md:text-left z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-capelton-green">
                HAVE SPECIFIC PROJECT REQUIREMENTS?
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Connect with Our Texas Project Team
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Send your project requirements by email or schedule a video meeting in Central Time (CT) to review layouts, lead times, and delivery coordination in Texas.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 z-10 shrink-0">
              <a
                href={`mailto:${SITE_US_CONFIG.email}`}
                className="py-3 px-5 rounded-full text-xs font-bold text-neutral-900 bg-white hover:bg-neutral-100 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-capelton-green" />
                <span>{SITE_US_CONFIG.email}</span>
              </a>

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
