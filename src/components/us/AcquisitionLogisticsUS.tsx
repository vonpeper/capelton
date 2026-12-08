"use client";

import React from "react";
import {
  ShieldCheck,
  Truck,
  CheckCircle2,
  ArrowRight,
  FileText,
  Layers,
  Sparkles,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";

interface AcquisitionLogisticsUSProps {
  onSelectOptionForQuote: (mode: string) => void;
}

export default function AcquisitionLogisticsUS({ onSelectOptionForQuote }: AcquisitionLogisticsUSProps) {
  return (
    <section id="logistics" className="py-16 sm:py-24 bg-white text-[#1d1d1f] relative overflow-hidden scroll-mt-20 border-t border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="text-xs font-semibold text-capelton-green uppercase tracking-wider block mb-2">
              COMMERCIAL ACQUISITION &amp; TEXAS LOGISTICS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.12] mb-3">
              Built to Move. Ready to Deliver Across Texas.
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              From a single mobile office to multi-unit project configurations, we coordinate transport and delivery to your Texas jobsite.
            </p>
          </div>
        </FadeIn>

        {/* Dual Cards Grid: Direct Purchase & Custom Project */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto mb-14">
          {/* Card 1: Direct Purchase */}
          <FadeIn direction="up" delay={80}>
            <div className="bg-[#fafafa] rounded-2xl p-6 sm:p-8 border border-black/[0.06] hover:border-black/20 hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#86868b] bg-black/[0.04] px-3 py-1 rounded-full">
                    DIRECT PURCHASE
                  </span>
                  <div className="w-8 h-8 rounded-full bg-black/[0.04] flex items-center justify-center text-capelton-green">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-black tracking-tight mb-2">
                  Standard Unit Purchase
                </h3>
                <p className="text-xs sm:text-sm text-[#6e6e73] mb-5 leading-relaxed">
                  Turnkey mobile office ownership built to published technical specifications and backed by direct manufacturer support.
                </p>

                <div className="space-y-2.5 mb-6 text-xs sm:text-sm text-[#1d1d1f]">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                    <span>Standardized 8×20 ft, 8×28 ft, and 8×8 ft floor plans</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                    <span>Air Conditioning System (Heating available upon request) &amp; 120V AC / 60 Hz receptacles</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                    <span>Direct factory structural warranty</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSelectOptionForQuote("8×20 ft Mobile Office");
                  const el = document.getElementById("rfq");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full py-3 px-5 rounded-full text-xs font-bold text-white bg-black hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 group cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </FadeIn>

          {/* Card 2: Custom Project Builds */}
          <FadeIn direction="up" delay={160}>
            <div className="bg-[#fafafa] rounded-2xl p-6 sm:p-8 border border-capelton-green/30 hover:border-capelton-green hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>CUSTOM BUILD</span>
                  </span>
                  <div className="w-8 h-8 rounded-full bg-capelton-green/10 flex items-center justify-center text-capelton-green">
                    <Layers className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-black tracking-tight mb-2">
                  Custom Modular Builds
                </h3>
                <p className="text-xs sm:text-sm text-[#6e6e73] mb-5 leading-relaxed">
                  Tailored interior partitions, workstation counts, electrical loads, and restroom combinations designed for your workflow.
                </p>

                <div className="space-y-2.5 mb-6 text-xs sm:text-sm text-[#1d1d1f]">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                    <span>Custom layouts tailored to your operational needs</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                    <span>CAD floor plan proposals before fabrication</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                    <span>Direct Texas jobsite delivery coordination</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSelectOptionForQuote("Custom Builds / Custom Design");
                  const el = document.getElementById("rfq");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full py-3 px-5 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all shadow-xs flex items-center justify-center gap-2 group cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </FadeIn>
        </div>

        {/* 3 Delivery Stages: Plan, Coordinate, Deliver */}
        <FadeIn direction="up">
          <div className="bg-[#fafafa] rounded-2xl p-6 sm:p-8 border border-black/[0.06] max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-capelton-green mb-2">
              <Truck className="w-3.5 h-3.5" />
              <span>DELIVERY COORDINATION · TEXAS</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#1d1d1f] mb-2">
              Coordinated Delivery in 3 Clear Steps
            </h3>
            <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed mb-6 max-w-2xl">
              We coordinate transportation so your mobile workspace arrives safely at your agreed Texas jobsite location.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white border border-black/[0.05]">
                <span className="text-xl font-bold text-capelton-green font-mono block mb-1">01</span>
                <h4 className="text-xs font-bold text-[#1d1d1f] mb-1">Plan</h4>
                <p className="text-[11px] text-[#6e6e73] leading-snug">
                  We review site access conditions, delivery timelines, and destination coordinates across Texas with your team.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-black/[0.05]">
                <span className="text-xl font-bold text-capelton-green font-mono block mb-1">02</span>
                <h4 className="text-xs font-bold text-[#1d1d1f] mb-1">Coordinate</h4>
                <p className="text-[11px] text-[#6e6e73] leading-snug">
                  Our logistics desk coordinates transport scheduling and dispatch directly to your confirmed site address.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-black/[0.05]">
                <span className="text-xl font-bold text-capelton-green font-mono block mb-1">03</span>
                <h4 className="text-xs font-bold text-[#1d1d1f] mb-1">Deliver</h4>
                <p className="text-[11px] text-[#6e6e73] leading-snug">
                  The unit arrives ready for leveling on its integrated steel leveling stands and connection to 120V AC / 60 Hz site power.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
