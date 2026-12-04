"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, X, ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const usClientLogos = [
  { name: "Bayer", src: "/images/clients/Logo_Bayer-1.png" },
  { name: "Bosch", src: "/images/clients/Logo_Bosch-1.png" },
  { name: "Cemex", src: "/images/clients/Logo_Cemex-1.png" },
  { name: "Engie", src: "/images/clients/Logo_Engie-1.png" },
  { name: "Fujita", src: "/images/clients/Logo_Fujita-1.svg" },
  { name: "ICA Fluor", src: "/images/clients/Logo_IcaFluor-1.png" },
  { name: "Liverpool", src: "/images/clients/Logo_Liverpool-1.png" },
  { name: "Marriott", src: "/images/clients/Logo_Marriott-1.svg" },
  { name: "Michelin", src: "/images/clients/Logo_Michelin-1.png" },
  { name: "New Fortress Energy", src: "/images/clients/Logo_NewFortress-1.svg" },
  { name: "Nissan", src: "/images/clients/Logo_Nissan-1.svg" },
  { name: "Steren", src: "/images/clients/Logo_Steren-1.png" },
  { name: "Toyota", src: "/images/clients/Logo_Toyota-1.svg" },
];

interface ProjectItem {
  title: string;
  category: string;
  location: string;
  image: string;
  brief: string;
  need: string;
  solution: string;
  statusLabel: string;
}

const featuredProjects: ProjectItem[] = [
  {
    title: "Michelin Commercial Fleet Hub",
    category: "Commercial Mobile Office",
    location: "Commercial Fleet Facility · Mexico",
    image: "/images/proyectos/MICHELIN.webp",
    brief: "Turnkey customer service and fleet operations module manufactured and deployed in Mexico on active commercial premises.",
    need: "Rapid on-site administrative workspace for customer service and fleet operations without permanent civil construction.",
    solution: "Turnkey mobile office equipped with commercial interior finishes, dedicated workstation wiring, and air conditioning.",
    statusLabel: "Manufactured & Deployed in Mexico",
  },
  {
    title: "Hydroelectric Infrastructure Camp",
    category: "Remote Site Compound",
    location: "Hydroelectric Infrastructure Site · Mexico",
    image: "/images/proyectos/CFE.webp",
    brief: "Modular field office units manufactured and deployed in Mexico for civil works and electrical maintenance teams.",
    need: "Provide functional field workspaces for civil works and electrical inspection personnel at a remote power generation site.",
    solution: "Insulated modular units built with a reinforced steel chassis, SPC rigid core flooring, and 3-inch insulated steel wall panels.",
    statusLabel: "Manufactured & Deployed in Mexico",
  },
  {
    title: "Airfield Expansion Operations Hub",
    category: "Supervisory Command Center",
    location: "Aviation Expansion Zone · State of Mexico, Mexico",
    image: "/images/proyectos/AIFA.webp",
    brief: "Large-format supervisory workspace manufactured and deployed in Mexico for civil contractors and engineering teams.",
    need: "Centralized field supervision space for contractors and engineering directors during active airport infrastructure expansion.",
    solution: "Large-format mobile office configured with private meeting space, supervisory workstations, and pre-wired electrical distribution.",
    statusLabel: "Manufactured & Deployed in Mexico",
  },
];

export default function ClientsUS() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section id="projects" className="py-16 sm:py-24 bg-white text-[#1d1d1f] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>MANUFACTURING PORTFOLIO · COMPANIES SERVED IN MEXICO</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.12] mb-3">
              Organizations Served Across Our Manufacturing History
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              The organizations and projects featured below were served through Capelton&apos;s established manufacturing operations in Mexico. CAPELTON LLC brings the same factory-built specifications and quality standards directly to commercial clients in Texas.
            </p>
          </div>
        </FadeIn>

        {/* 1. Continuous Marquee Carousel */}
        <FadeIn direction="up" delay={80}>
          <div className="relative w-full overflow-hidden py-6 mb-16">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="animate-marquee flex items-center">
              {[...usClientLogos, ...usClientLogos].map((client, idx) => (
                <div
                  key={idx}
                  className="relative w-36 sm:w-44 h-12 sm:h-14 shrink-0 mx-6 sm:mx-10 flex items-center justify-center select-none"
                  title={`${client.name} — Capelton Mexico Portfolio`}
                >
                  <Image
                    src={client.src}
                    alt={`${client.name} - Capelton Manufacturing Client (Mexico)`}
                    fill
                    sizes="200px"
                    className="object-contain"
                    style={{
                      filter:
                        "grayscale(100%) sepia(100%) hue-rotate(85deg) saturate(220%) brightness(0.75) opacity(0.6)",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* 2. Projects Subheader */}
        <FadeIn direction="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-capelton-green block mb-1">
                CAPELTON MANUFACTURING TRACK RECORD (MEXICO)
              </span>
              <h3 className="text-2xl sm:text-4xl font-bold text-black tracking-tight leading-[1.15]">
                Selected Reference Projects
              </h3>
              <p className="text-xs sm:text-sm text-[#6e6e73] font-normal leading-relaxed mt-1.5 max-w-2xl">
                Real mobile workspaces manufactured and deployed at commercial and infrastructure sites in Mexico, illustrating the build quality now available to Texas buyers.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-capelton-green hover:underline shrink-0"
            >
              <span>View full reference portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </FadeIn>

        {/* 3. Featured Projects Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((proj, idx) => (
            <FadeIn key={idx} delay={idx * 60} direction="up">
              <div
                onClick={() => setSelectedProject(proj)}
                className="group relative h-72 sm:h-80 md:h-96 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 select-none"
              >
                <Image
                  src={proj.image}
                  alt={`${proj.title} - ${proj.location}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 group-hover:from-black/90 transition-colors" />

                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-md text-white border border-white/15 shadow-sm">
                    <Globe2 className="w-3 h-3 text-capelton-green" />
                    <span>{proj.statusLabel}</span>
                  </span>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end">
                  <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-capelton-green mb-1">
                    {proj.category}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-1.5 group-hover:text-neutral-100 transition-colors">
                    {proj.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-white/85 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>{proj.location}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-white/75 group-hover:text-white flex items-center gap-1 mt-3 transition-colors">
                    <span>View project details</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Project Case Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-black/10 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-neutral-900">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 700px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-capelton-green/20 text-capelton-green border border-capelton-green/30 backdrop-blur-sm mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-capelton-green" />
                  {selectedProject.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                  {selectedProject.title}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-white/85 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                  <span>{selectedProject.location}</span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#86868b] mb-1">
                  Operational Need
                </h4>
                <p className="text-sm text-[#1d1d1f] leading-relaxed">
                  {selectedProject.need}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-capelton-green mb-1">
                  Capelton Engineering Solution
                </h4>
                <p className="text-sm text-[#515154] leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>

              <div className="pt-4 border-t border-black/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-capelton-green">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{selectedProject.statusLabel}</span>
                </div>
                <a
                  href="#rfq"
                  onClick={() => setSelectedProject(null)}
                  className="w-full sm:w-auto py-2.5 px-5 rounded-full text-xs font-bold text-white bg-black hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
