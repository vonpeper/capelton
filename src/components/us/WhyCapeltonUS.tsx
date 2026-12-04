"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, HardHat, Compass, CheckCircle2, ArrowRight, ChevronDown } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const pillars = [
  {
    icon: Compass,
    title: "1. We Understand Your Operation",
    subtitle: "Built for buyers, site teams, and real jobsite environments.",
    description: "We design every workspace around how teams actually work: durable flooring, practical workstation layouts, dedicated electrical circuits for essential jobsite equipment, and reliable climate control built for daily operations.",
    points: [
      "Ergonomic spacing for desk, plan review, and team meetings",
      "Heavy-duty electrical layout with dedicated equipment circuits",
      "Climate control designed for sustained continuous operation",
      "6 mm Glass Awning Windows with built-in security bars",
    ],
  },
  {
    icon: HardHat,
    title: "2. We Build with Purpose",
    subtitle: "Durable materials and quality manufacturing processes.",
    description: "Capelton units are engineered directly at our manufacturing facility with a rigid structural steel frame, 3\" insulated steel wall panels, and high-performance commercial interior finishes built for long-term service.",
    points: [
      "Rigid steel structural tube frame engineered for repeated transport",
      "3\" insulated steel wall panels for structural durability",
      "SPC Rigid Core Flooring over reinforced subfloor",
      "Fully finished interior — ready for immediate deployment upon delivery",
    ],
  },
  {
    icon: ShieldCheck,
    title: "3. We Stand Behind Every Unit We Deliver",
    subtitle: "Direct factory support, guidance, and ongoing service.",
    description: "Our commitment extends well beyond delivery. We provide direct factory support, transparent scheduling, and responsive manufacturer-backed assistance to keep your operation running smoothly.",
    points: [
      "Factory-direct communication from consultation through delivery",
      "Fast lead times with transparent production scheduling",
      "Direct manufacturer warranty on chassis and structural envelope",
      "Dedicated operational support and technical submittals directly from Dallas",
    ],
  },
];

export default function WhyCapeltonUS() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="why-capelton" className="py-16 sm:py-24 bg-[#fafafa] text-[#1d1d1f] scroll-mt-20 border-t border-black/[0.05]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>THE CAPELTON ADVANTAGE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.12] mb-3">
              What Makes Capelton Different
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              We design and manufacture modular mobile workspaces that endure rough handling, remote territory deployment, and continuous commercial duty.
            </p>
          </div>
        </FadeIn>

        {/* Accordion for Elements 1, 2, 3 */}
        <div className="space-y-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isOpen = openIndex === idx;

            return (
              <FadeIn key={idx} direction="up" delay={idx * 60}>
                <div
                  className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "border-capelton-green/40 shadow-sm ring-1 ring-capelton-green/20"
                      : "border-black/[0.07] hover:border-black/20 hover:shadow-xs"
                  }`}
                >
                  {/* Accordion Trigger Header */}
                  <button
                    type="button"
                    onClick={() => toggleAccordion(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`accordion-content-${idx}`}
                    id={`accordion-trigger-${idx}`}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-capelton-green"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      {/* Icon Badge */}
                      <div
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${
                          isOpen
                            ? "bg-capelton-green text-white shadow-xs"
                            : "bg-black/[0.04] text-[#1d1d1f] group-hover:bg-capelton-green/10 group-hover:text-capelton-green"
                        }`}
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>

                      {/* Header Text */}
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-bold text-[#1d1d1f] tracking-tight leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-capelton-green font-medium mt-0.5 truncate sm:whitespace-normal">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Chevron Indicator */}
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                        isOpen
                          ? "bg-capelton-green/10 text-capelton-green"
                          : "bg-black/[0.03] text-neutral-500 group-hover:bg-black/[0.06] group-hover:text-neutral-800"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ease-in-out ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {/* Accordion Expandable Content with Smooth Height Animation */}
                  <div
                    id={`accordion-content-${idx}`}
                    role="region"
                    aria-labelledby={`accordion-trigger-${idx}`}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-6 sm:px-6 sm:pb-7 pt-2 border-t border-black/[0.05]">
                        <p className="text-xs sm:text-sm text-[#515154] leading-relaxed mb-5 max-w-3xl">
                          {pillar.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-4 border-t border-black/[0.05]">
                          {pillar.points.map((pt, pIdx) => (
                            <div
                              key={pIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3a3a3c] bg-neutral-50/80 p-3 rounded-xl border border-black/[0.03]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                              <span className="leading-snug font-medium">{pt}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Link to Our Company Page */}
        <FadeIn direction="up" delay={200}>
          <div className="mt-12 pt-8 border-t border-black/[0.06] text-center">
            <Link
              href="/our-company"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-800 hover:text-capelton-green transition-colors group"
            >
              <span>Learn more about our manufacturing pedigree, history, and technical build specifications in Our Company</span>
              <ArrowRight className="w-3.5 h-3.5 text-capelton-green transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
