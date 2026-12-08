"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  FileText,
  Layers,
  Paintbrush,
  Zap,
  Network,
  Camera,
  Box,
  Mail,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { SITE_US_CONFIG } from "@/config/site-us";

interface CustomBuildsHomeSectionUSProps {
  onSelectCustomProject: (modelTitle: string) => void;
}

const CUSTOM_DESIGN_PILLARS = [
  {
    icon: Layers,
    title: "Custom Layouts & Partitions",
    description:
      "Private executive offices, conference zones, integrated restrooms, reception counters, and tailored door or window placements.",
  },
  {
    icon: Paintbrush,
    title: "Interior & Exterior Finishes",
    description:
      "Commercial interior specifications, SPC rigid core flooring, melamine workstations, and corporate exterior branding readiness.",
  },
  {
    icon: Zap,
    title: "Electrical & Special Installations",
    description:
      "Dedicated 120V AC / 60 Hz circuits, voice & data outlets, lighting upgrades, and Air Conditioning Systems (heating upon request).",
  },
  {
    icon: Network,
    title: "Multi-Unit Interconnections",
    description:
      "Coordinated multi-module configurations and interconnected workspaces engineered for expanding teams and field headquarters.",
  },
];

const GALLERY_ITEMS = [
  {
    src: "/images/models/hotel12x60/planta_3d_distribucion_2027.webp",
    alt: "Conceptual 3D interior floor plan render for multi-room custom modular build",
    badge: "Conceptual Render",
    isRealPhoto: false,
    title: "Multi-Room Partitioned Layout",
    subtitle: "3D Architectural Visualization",
  },
  {
    src: "/images/proyectos/AIFA.webp",
    alt: "Real custom modular supervisory command deployment manufactured and deployed in Mexico",
    badge: "Real Custom Deployment",
    isRealPhoto: true,
    title: "Supervisory Command Office",
    subtitle: "Manufactured & Deployed in Mexico",
  },
  {
    src: "/images/proyectos/MICHELIN.webp",
    alt: "Real custom commercial fleet operations hub manufactured and deployed in Mexico",
    badge: "Real Custom Deployment",
    isRealPhoto: true,
    title: "Commercial Fleet Operations Hub",
    subtitle: "Manufactured & Deployed in Mexico",
  },
];

export default function CustomBuildsHomeSectionUS({
  onSelectCustomProject,
}: CustomBuildsHomeSectionUSProps) {
  const handleDiscussCustom = () => {
    onSelectCustomProject("Custom Builds / Custom Design");
    const el = document.getElementById("rfq");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="custom-builds"
      style={{ backgroundColor: "#0c1118", color: "#ffffff" }}
      className="py-18 sm:py-24 bg-[#0c1118] text-white relative overflow-hidden scroll-mt-20 border-y border-white/10"
    >
      {/* Ambient accent glows */}
      <div className="absolute -top-24 right-1/4 w-[520px] h-[340px] bg-capelton-green/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/6 w-[420px] h-[260px] bg-white/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Specific Hero for Custom Builds / Custom Design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          <div className="lg:col-span-6 space-y-5">
            <FadeIn direction="up">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/15 border border-capelton-green/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>CUSTOM BUILDS</span>
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-white/85 bg-white/10 border border-white/15">
                  CUSTOM DESIGN
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] mb-4">
                Custom Design. Without the Premium Price Tag.
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed mb-4">
                Your operation is unique. Your workspace should be too. We customize what matters, without adding unnecessary costs.
              </p>

              {/* Preserved Capelton Philosophy */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-capelton-green/30 mb-6">
                <span className="w-2 h-2 rounded-full bg-capelton-green shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                  Standardize what works. Customize what matters.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleDiscussCustom}
                  className="py-3.5 px-7 rounded-full text-xs sm:text-sm font-bold text-white bg-capelton-green hover:bg-[#009435] transition-all shadow-[0_4px_20px_rgba(0,177,64,0.35)] flex items-center justify-center gap-2 group cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Discuss Your Custom Project</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform shrink-0" />
                </button>

                <Link
                  href="/custom-builds"
                  className="py-3.5 px-6 rounded-full text-xs sm:text-sm font-semibold text-center text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Explore Custom Builds</span>
                  <ArrowRight className="w-3.5 h-3.5 text-capelton-green" />
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Featured Custom Project Render */}
          <div className="lg:col-span-6">
            <FadeIn direction="up" delay={80}>
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/15 p-4 sm:p-6 shadow-2xl">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/15">
                    <Box className="w-3 h-3 text-capelton-green" />
                    <span>Conceptual Render · Custom Modular Complex</span>
                  </span>
                  <span className="text-[11px] font-mono text-neutral-400">
                    Tailored Configuration
                  </span>
                </div>

                <div className="relative w-full h-[230px] sm:h-[310px] rounded-2xl bg-neutral-950/60 border border-white/10 overflow-hidden flex items-center justify-center p-4">
                  <Image
                    src="/images/models/hotel12x60.webp"
                    alt="Conceptual 3D render of a Capelton Custom Builds modular workspace configuration"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-3"
                  />
                </div>

                <p className="text-[11px] text-neutral-400 mt-3 leading-relaxed">
                  Built on proven structural steel framing and 3&quot; pre-painted steel wall panels — customized in layout, finish, electrical load, and multi-unit connection.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Visual Customization Possibilities Grid */}
        <FadeIn direction="up" delay={120}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {CUSTOM_DESIGN_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-capelton-green/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-capelton-green/15 text-capelton-green flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1.5 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* Gallery Block: Clearly Distinguishing Conceptual Renders vs Real Custom Deployments */}
        <FadeIn direction="up" delay={160}>
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-capelton-green block mb-1">
                  VISUAL REFERENCE GALLERY
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Conceptual Renders &amp; Real Custom Deployments
                </h3>
              </div>
              <a
                href={`mailto:${SITE_US_CONFIG.email}?subject=Custom%20Builds%20%2F%20Custom%20Design%20Inquiry`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 hover:text-capelton-green transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-capelton-green" />
                <span>Send custom drawings to {SITE_US_CONFIG.email}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {GALLERY_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden bg-white/[0.04] border border-white/10 flex flex-col"
                >
                  <div className="relative w-full h-48 bg-neutral-950/70">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={item.isRealPhoto ? "object-cover" : "object-contain p-3"}
                      loading="lazy"
                    />
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                        item.isRealPhoto
                          ? "bg-capelton-green/85 text-white border-capelton-green"
                          : "bg-black/75 text-neutral-200 border-white/20"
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
                    <h4 className="text-sm font-bold text-white">{item.title}</h4>
                    <p className="text-[11px] text-neutral-400 mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
