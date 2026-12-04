"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import NavbarUS from "@/components/us/NavbarUS";
import FooterUS from "@/components/us/FooterUS";
import RFQForm from "@/components/us/RFQForm";

const SPECIAL_USE_CASES = [
  {
    title: "Multi-Unit Office Layouts",
    tag: "Expanded Field Offices",
    description:
      "Coordinated modular units configured for larger project management teams, collaborative workspaces, and meeting areas.",
    points: [
      "Custom interior partitioning for private offices and conference zones",
      "Air Conditioning System (heating available upon request)",
      "120V AC / 60 Hz electrical layout & optional voice/data outlets",
    ],
  },
  {
    title: "Tailored Interior Configurations",
    tag: "Custom Floor Plans",
    description:
      "Adapt standard 8×20 ft and 8×28 ft platforms with custom workstation counts, partition placements, and integrated restrooms.",
    points: [
      "Flexible placement of 15 mm black melamine-faced MDF workstations",
      "Optional restroom integration and kitchenette prep",
      "Additional upholstered chairs and door closers upon request",
    ],
  },
  {
    title: "Access Control & Site Checkpoints",
    tag: "Portable Booths",
    description:
      "Tailored portable booth configurations for security / surveillance, visitor reception, access control, ticketing, and operational supervision.",
    points: [
      "Aluminum sliding windows for perimeter visibility and pass-through",
      "Aluminum entry door with optional door closer",
      "3\" pre-painted steel wall panels and SPC rigid core flooring",
    ],
  },
  {
    title: "Corporate Branding & Exterior Finishes",
    tag: "Site Identity",
    description:
      "Align modular units with your company identity and site standards prior to delivery.",
    points: [
      "Pre-painted steel wall panels with clean commercial presentation",
      "Project-specific signage and corporate branding preparation",
      "Consistent interior finishes across multi-unit deployments",
    ],
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Operational Discovery",
    description:
      "Share your headcount, workstation needs, layout preferences, and jobsite location via email or video meeting.",
  },
  {
    step: "02",
    title: "Layout Proposal & Quote",
    description:
      "Our team prepares a tailored floor plan proposal, equipment breakdown, and formal project quote.",
  },
  {
    step: "03",
    title: "Direct Factory Production",
    description:
      "Built at our manufacturing facility with steel structural framing, 3\" pre-painted steel wall panels, and commercial interior fit-out.",
  },
  {
    step: "04",
    title: "Coordinated Texas Delivery",
    description:
      "Scheduled freight coordination directly to your agreed jobsite location in Texas, ready for utility connections.",
  },
];

export default function CustomBuildsUS() {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] flex flex-col">
      <NavbarUS />

      <main className="flex-grow pt-24 sm:pt-28 pb-16">
        {/* Header Hero */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center pt-8 pb-12 sm:pb-16">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>CUSTOM MODULAR BUILDS</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1] mb-4 max-w-4xl mx-auto">
              Custom Modular Builds: Configured Around Your Operation.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-[#6e6e73] max-w-2xl mx-auto font-normal leading-relaxed">
              Every operation is different. We work with your team to configure practical layouts, equipment, and finishes suited to your project in Texas.
            </p>
          </FadeIn>
        </section>

        {/* Use Cases Grid */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-semibold text-capelton-green uppercase tracking-wider block mb-2">
                CONFIGURABLE APPLICATIONS
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-black tracking-tight mb-3">
                Practical Customizations Built on Proven Platforms
              </h2>
              <p className="text-sm text-[#6e6e73]">
                Adapt our modular office and portable booth architecture to match your site workflow.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {SPECIAL_USE_CASES.map((useCase, idx) => (
                <div
                  key={idx}
                  className="bg-[#fafafa] rounded-2xl p-6 sm:p-7 border border-black/[0.06] hover:border-black/20 hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-2.5 py-0.5 rounded-full inline-block mb-3">
                      {useCase.tag}
                    </span>
                    <h3 className="text-lg font-bold text-black mb-2">
                      {useCase.title}
                    </h3>
                    <p className="text-xs text-[#6e6e73] leading-relaxed mb-4">
                      {useCase.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.05] space-y-1.5">
                    {useCase.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2 text-xs text-neutral-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* 4-Step Process */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="bg-neutral-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-xs font-bold uppercase tracking-wider text-capelton-green block mb-2">
                  THE CUSTOM BUILD PROCESS
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3">
                  From Project Scope to Site Delivery
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300">
                  A structured, transparent workflow from initial review through delivery coordination.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PROCESS_STEPS.map((p, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-3xl font-bold font-mono text-capelton-green block mb-3">
                        {p.step}
                      </span>
                      <h3 className="text-base font-bold text-white mb-2 leading-snug">
                        {p.title}
                      </h3>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed pt-3 border-t border-white/10">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Unified Dual RFQ Form preselected to Custom Project / Other */}
        <RFQForm selectedModelCode="Custom Project / Other" />
      </main>

      <FooterUS />
    </div>
  );
}
