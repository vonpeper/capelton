"use client";

import React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  FileText,
  Layers,
  Paintbrush,
  Zap,
  Network,
  Camera,
  Box,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import NavbarUS from "@/components/us/NavbarUS";
import FooterUS from "@/components/us/FooterUS";
import RFQForm from "@/components/us/RFQForm";

const CUSTOMIZATION_CATEGORIES = [
  {
    icon: Layers,
    title: "Custom Layouts & Interior Partitions",
    tag: "Custom Floor Plans",
    description:
      "Adapt standard 8×20 ft and 8×28 ft platforms — or expanded footprints — with private offices, conference zones, reception desks, and integrated restrooms.",
    points: [
      "Flexible placement of 15 mm (0.59\") black melamine-faced MDF workstations",
      "Private executive offices, meeting rooms, and optional restroom layouts",
      "Tailored aluminum door and window positioning to fit your site access",
    ],
  },
  {
    icon: Paintbrush,
    title: "Interior & Exterior Finishes",
    tag: "Finishes & Site Identity",
    description:
      "Select durable commercial interior finishes and exterior presentation aligned with your corporate identity before the unit leaves the factory.",
    points: [
      "3\" pre-painted steel wall panels with clean commercial finish",
      "SPC rigid core flooring suited for continuous jobsite foot traffic",
      "Corporate signage preparation and consistent multi-unit appearance",
    ],
  },
  {
    icon: Zap,
    title: "Electrical & Special Installations",
    tag: "MEP & Climate",
    description:
      "Configure power circuits, lighting, data connectivity, and climate control around the exact equipment your crew operates every day.",
    points: [
      "Dedicated 120V AC / 60 Hz circuits and additional duplex receptacles",
      "Voice & data outlets, LED lighting packages, and door closers",
      "Air Conditioning Systems sized to layout (heating available upon request)",
    ],
  },
  {
    icon: Network,
    title: "Multi-Unit Interconnections",
    tag: "Expanded Complexes",
    description:
      "Connect multiple modular units into a unified site headquarters, training room, or operational compound without permanent civil construction.",
    points: [
      "Coordinated side-by-side or linked multi-unit arrangements",
      "Shared corridors, collaborative bullpens, and separated supervisory suites",
      "Engineered on standardized structural platforms to keep budgets predictable",
    ],
  },
];

const CUSTOM_GALLERY = [
  {
    src: "/images/models/hotel12x60.webp",
    alt: "Conceptual 3D render of a custom multi-unit Capelton modular building",
    badge: "Conceptual Render",
    isRealPhoto: false,
    title: "Extended Multi-Module Building",
    caption: "Conceptual 3D Exterior Render — Illustrative custom footprint",
  },
  {
    src: "/images/models/hotel12x60/planta_3d_distribucion_2027.webp",
    alt: "Conceptual 3D floor plan render of partitioned modular rooms",
    badge: "Conceptual Render",
    isRealPhoto: false,
    title: "Partitioned Interior Architecture",
    caption: "Conceptual 3D Floor Plan — Custom room distribution",
  },
  {
    src: "/images/proyectos/AIFA.webp",
    alt: "Real custom modular supervisory command office manufactured and deployed in Mexico",
    badge: "Real Custom Deployment",
    isRealPhoto: true,
    title: "Airfield Expansion Command Office",
    caption: "Real Custom Project — Manufactured & Deployed in Mexico",
  },
  {
    src: "/images/proyectos/MICHELIN.webp",
    alt: "Real custom commercial fleet hub manufactured and deployed in Mexico",
    badge: "Real Custom Deployment",
    isRealPhoto: true,
    title: "Michelin Commercial Fleet Hub",
    caption: "Real Custom Project — Manufactured & Deployed in Mexico",
  },
  {
    src: "/images/proyectos/CFE.webp",
    alt: "Real custom multi-unit field camp manufactured and deployed in Mexico",
    badge: "Real Custom Deployment",
    isRealPhoto: true,
    title: "Hydroelectric Site Modular Camp",
    caption: "Real Custom Project — Manufactured & Deployed in Mexico",
  },
  {
    src: "/images/proyectos/LIVERPOOL.webp",
    alt: "Real custom branded commercial workspace manufactured and deployed in Mexico",
    badge: "Real Custom Deployment",
    isRealPhoto: true,
    title: "Commercial Logistics Support Module",
    caption: "Real Custom Project — Manufactured & Deployed in Mexico",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Operational Discovery",
    description:
      "Share your headcount, workstation needs, layout preferences, and Texas delivery location via email or a Central Time video meeting.",
  },
  {
    step: "02",
    title: "Custom Design Proposal & Quote",
    description:
      "We prepare a practical floor plan layout, equipment breakdown, and formal quote with a unique project reference number.",
  },
  {
    step: "03",
    title: "Standardized Factory Production",
    description:
      "Fabricated on our proven structural steel framing and 3\" pre-painted steel wall panels — customizing what matters without unnecessary cost.",
  },
  {
    step: "04",
    title: "Coordinated Texas Delivery",
    description:
      "Scheduled freight coordination directly to your agreed jobsite location in Texas, ready for utility connections.",
  },
];

export default function CustomBuildsUS() {
  const scrollToRfq = () => {
    const el = document.getElementById("rfq");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] flex flex-col">
      <NavbarUS />

      <main className="flex-grow pt-20 sm:pt-24 pb-16">
        {/* High-Impact Custom Builds / Custom Design Hero */}
        <section
          style={{ backgroundColor: "#0c1118", color: "#ffffff" }}
          className="bg-[#0c1118] text-white py-14 sm:py-20 mb-16 sm:mb-20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-1/4 w-[480px] h-[300px] bg-capelton-green/15 rounded-full blur-[130px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <FadeIn direction="up">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-capelton-green/15 text-capelton-green border border-capelton-green/30 text-xs font-bold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>CUSTOM BUILDS</span>
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15 text-xs font-semibold uppercase tracking-wider">
                      CUSTOM DESIGN
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-4">
                    Custom Design. Without the Premium Price Tag.
                  </h1>

                  <p className="text-sm sm:text-base md:text-lg text-neutral-300 font-normal leading-relaxed mb-5">
                    Your operation is unique. Your workspace should be too. We customize what matters, without adding unnecessary costs.
                  </p>

                  <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/[0.06] border border-capelton-green/30 mb-6">
                    <span className="w-2 h-2 rounded-full bg-capelton-green shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      Standardize what works. Customize what matters.
                    </span>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={scrollToRfq}
                      className="py-3.5 px-7 rounded-full text-xs sm:text-sm font-bold text-white bg-capelton-green hover:bg-[#009435] transition-all shadow-[0_4px_20px_rgba(0,177,64,0.35)] inline-flex items-center gap-2 group cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Discuss Your Custom Project</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </FadeIn>
              </div>

              <div className="lg:col-span-6">
                <FadeIn direction="up" delay={80}>
                  <div className="rounded-3xl bg-white/[0.05] border border-white/15 p-4 sm:p-6 shadow-2xl">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/15">
                        <Box className="w-3 h-3 text-capelton-green" />
                        <span>Conceptual Render</span>
                      </span>
                      <span className="text-[11px] font-mono text-neutral-400">
                        Custom Design Platform
                      </span>
                    </div>
                    <div className="relative w-full h-[240px] sm:h-[320px] rounded-2xl bg-neutral-950/60 border border-white/10 overflow-hidden">
                      <Image
                        src="/images/models/hotel12x60.webp"
                        alt="Conceptual render of custom modular workspace build by CAPELTON LLC"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain p-4"
                      />
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Customization Capabilities Grid */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-semibold text-capelton-green uppercase tracking-wider block mb-2">
                CUSTOM DESIGN CAPABILITIES
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-black tracking-tight mb-3">
                Standardize What Works. Customize What Matters.
              </h2>
              <p className="text-sm text-[#6e6e73]">
                We start from proven structural framing and modular envelopes, then adapt layouts, finishes, electrical systems, and interconnections to match your operation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {CUSTOMIZATION_CATEGORIES.map((useCase, idx) => {
                const Icon = useCase.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#fafafa] rounded-2xl p-6 sm:p-7 border border-black/[0.06] hover:border-black/20 hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-2.5 py-0.5 rounded-full">
                          {useCase.tag}
                        </span>
                        <div className="w-9 h-9 rounded-xl bg-white border border-black/[0.06] text-capelton-green flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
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
                );
              })}
            </div>
          </FadeIn>
        </section>

        {/* Visual Gallery: Conceptual Renders vs Real Custom Deployments */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold text-capelton-green uppercase tracking-wider block mb-2">
                  PROJECT GALLERY · TRANSPARENT VISUALS
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-black tracking-tight mb-2">
                  Conceptual Renders vs. Real Custom Deployments
                </h2>
                <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                  Every image below is explicitly labeled so you can distinguish conceptual 3D visualizations from real custom units manufactured and deployed in Mexico by Capelton&apos;s production team.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToRfq}
                className="py-2.5 px-5 rounded-full text-xs font-bold text-white bg-black hover:bg-capelton-green transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <span>Discuss Your Custom Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CUSTOM_GALLERY.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden bg-[#fafafa] border border-black/[0.06] flex flex-col"
                >
                  <div className="relative w-full h-52 bg-neutral-100">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={item.isRealPhoto ? "object-cover" : "object-contain p-3"}
                      loading="lazy"
                    />
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                        item.isRealPhoto
                          ? "bg-capelton-green text-white"
                          : "bg-black/80 text-white"
                      }`}
                    >
                      {item.isRealPhoto ? (
                        <Camera className="w-3 h-3" />
                      ) : (
                        <Box className="w-3 h-3 text-capelton-green" />
                      )}
                      <span>{item.badge}</span>
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-black">{item.title}</h3>
                    <p className="text-xs text-[#6e6e73] mt-0.5">{item.caption}</p>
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
                  A structured, transparent workflow from initial Custom Design consultation through Texas delivery coordination.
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

        {/* Unified Dual RFQ Form preselected to Custom Builds / Custom Design */}
        <RFQForm selectedModelCode="Custom Builds / Custom Design" />
      </main>

      <FooterUS />
    </div>
  );
}
