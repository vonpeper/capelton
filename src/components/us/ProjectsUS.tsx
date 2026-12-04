"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  X,
  ArrowRight,
  Mail,
  Globe2,
  Building2,
  CheckCircle2,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import NavbarUS from "@/components/us/NavbarUS";
import FooterUS from "@/components/us/FooterUS";
import { SITE_US_CONFIG } from "@/config/site-us";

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
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  brief: string;
  need: string;
  solution: string;
  result: string;
  statusLabel: string;
}

const FIELD_PROJECTS: ProjectItem[] = [
  {
    id: "michelin",
    title: "Michelin Commercial Fleet Operations Hub",
    category: "Commercial Mobile Office",
    location: "Commercial Fleet Facility · Mexico",
    image: "/images/proyectos/MICHELIN.webp",
    brief: "Turnkey customer service and fleet operations module manufactured and deployed in Mexico on active commercial premises.",
    need: "Rapid administrative presence for commercial fleet dispatch and driver coordination without waiting for permanent civil construction.",
    solution: "Turnkey mobile office equipped with commercial interior finishes, SPC rigid core flooring, dedicated workstation wiring, and air conditioning.",
    result: "Delivered ready for site leveling and power connection to support daily fleet dispatch operations.",
    statusLabel: "Manufactured & Deployed in Mexico",
  },
  {
    id: "cfe",
    title: "Hydroelectric Infrastructure Camp",
    category: "Remote Site Compound",
    location: "Hydroelectric Infrastructure Site · Mexico",
    image: "/images/proyectos/CFE.webp",
    brief: "Modular field offices manufactured and deployed in Mexico to support civil works and electrical maintenance teams.",
    need: "Accommodate civil works and electrical inspection personnel at a remote power generation project.",
    solution: "Insulated modular units built with a reinforced structural steel chassis, SPC rigid core flooring, and 3-inch insulated steel wall panels.",
    result: "Delivered practical, climate-controlled field workspaces built for remote jobsite operations.",
    statusLabel: "Manufactured & Deployed in Mexico",
  },
  {
    id: "aifa",
    title: "Airfield Expansion Command Center",
    category: "Supervisory Command Center",
    location: "Aviation Expansion Zone · State of Mexico, Mexico",
    image: "/images/proyectos/AIFA.webp",
    brief: "Large-format supervisory workspace manufactured and deployed in Mexico for civil contractors and engineering directors.",
    need: "Centralized supervisory workspace for engineering directors, surveyors, and field inspectors during active airfield construction.",
    solution: "Large-format mobile office configured with private meeting area, supervisory workstations, and pre-wired electrical distribution.",
    result: "Provided an organized on-site engineering office throughout multi-phase civil construction.",
    statusLabel: "Manufactured & Deployed in Mexico",
  },
  {
    id: "gatehouse",
    title: "Industrial Perimeter Gatehouse Deployment",
    category: "8×8 ft Portable Booth",
    location: "Industrial Logistics Corridor · Mexico",
    image: "/images/models/cmv6m2.webp?v=2027",
    brief: "8×8 ft Portable Booth configuration built for security, access control, and inbound gate supervision.",
    need: "Compact checkpoint workspace for vehicle check-in, access control, and site reception with wide perimeter visibility.",
    solution: "8×8 ft Portable Booth with 3 aluminum sliding windows, 1 aluminum entry door, integrated workstation, LED lighting, and 1 A/C system.",
    result: "Compact 64 sq. ft. footprint (56 sq. ft. usable interior) suited for fast gate placement and 120V AC / 60 Hz connection.",
    statusLabel: "Reference Configuration · Mexico Portfolio",
  },
  {
    id: "industrial-office-8x28",
    title: "Industrial Corridor Project Office",
    category: "8×28 ft Mobile Office",
    location: "Industrial & Energy Corridor · Mexico",
    image: "/images/models/cm8m.webp?v=2027",
    brief: "8×28 ft Mobile Office configured with private office separation and integrated restroom.",
    need: "On-site management workspace for project engineers and safety coordinators requiring private meeting space and integrated sanitation.",
    solution: "8×28 ft Mobile Office featuring 3-inch insulated steel wall panels, 2 A/C systems in private-office layout, 6 steel leveling stands, and integrated restroom.",
    result: "Provides 206 sq. ft. of usable interior floor area with four dedicated workstations and direct jobsite readiness.",
    statusLabel: "Reference Configuration · Mexico Portfolio",
  },
  {
    id: "field-office-8x20",
    title: "Multi-Unit Field Engineering Office",
    category: "8×20 ft Mobile Office",
    location: "Civil Infrastructure Corridor · Mexico",
    image: "/images/models/cm6m.webp?v=2027",
    brief: "8×20 ft Mobile Office units deployed for surveying, administration, and field supervision teams.",
    need: "Relocatable commercial offices that can move between project phases as field operations advance.",
    solution: "Single-axle 8×20 ft Mobile Office with 4 steel leveling stands, 4 workstations, 2 aluminum awning windows, and 5 LED fixtures.",
    result: "Delivered 146 sq. ft. of usable interior space per unit ready for rapid site leveling and utility hookup.",
    statusLabel: "Reference Configuration · Mexico Portfolio",
  },
];

export default function ProjectsUS() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] flex flex-col">
      <NavbarUS />

      <main className="flex-grow pt-24 sm:pt-28 pb-16">
        {/* Header Hero */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center pt-8 pb-10 sm:pb-12">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-4">
              <Globe2 className="w-3.5 h-3.5" />
              <span>CAPELTON MANUFACTURING PORTFOLIO · DEPLOYED IN MEXICO</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1] mb-4 max-w-4xl mx-auto">
              Reference Projects &amp; Manufacturing Track Record
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-[#6e6e73] max-w-2xl mx-auto font-normal leading-relaxed">
              The deployments below were manufactured and delivered in Mexico by Capelton&apos;s production team. CAPELTON LLC brings these same engineered specifications directly to commercial projects in Texas.
            </p>
          </FadeIn>
        </section>

        {/* Client Logos Marquee */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <FadeIn direction="up">
            <p className="text-center text-[11px] font-semibold uppercase tracking-wider text-[#86868b] mb-3">
              Select organizations served by Capelton in Mexico
            </p>
            <div className="relative w-full overflow-hidden py-4 border-y border-black/[0.05]">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

              <div className="animate-marquee flex items-center">
                {[...usClientLogos, ...usClientLogos].map((client, idx) => (
                  <div
                    key={idx}
                    className="relative w-36 sm:w-44 h-12 shrink-0 mx-6 sm:mx-8 flex items-center justify-center select-none"
                    title={`${client.name} — Capelton Mexico Portfolio`}
                  >
                    <Image
                      src={client.src}
                      alt={`${client.name} - Capelton Manufacturing Client (Mexico)`}
                      fill
                      sizes="180px"
                      className="object-contain"
                      style={{
                        filter:
                          "grayscale(100%) sepia(100%) hue-rotate(85deg) saturate(220%) brightness(0.75) opacity(0.65)",
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Field Deployments Grid */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FIELD_PROJECTS.map((project, idx) => (
              <FadeIn key={project.id} direction="up" delay={idx * 60}>
                <div
                  onClick={() => setSelectedProject(project)}
                  className="bg-[#fafafa] rounded-2xl p-5 sm:p-6 border border-black/[0.06] hover:border-black/20 hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group cursor-pointer"
                >
                  <div>
                    <div className="relative w-full h-[200px] rounded-xl overflow-hidden mb-4 bg-neutral-100 border border-black/[0.04]">
                      <Image
                        src={project.image}
                        alt={`${project.title} - ${project.location}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute top-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-white px-2.5 py-1 rounded-md">
                        {project.statusLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-capelton-green mb-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </div>

                    <h2 className="text-base sm:text-lg font-bold text-black mb-2 leading-snug group-hover:text-capelton-green transition-colors">
                      {project.title}
                    </h2>

                    <p className="text-xs text-[#6e6e73] leading-relaxed mb-4">
                      {project.brief}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-neutral-800">
                    <span className="text-neutral-500">{project.category}</span>
                    <span className="inline-flex items-center gap-1 text-capelton-green group-hover:translate-x-1 transition-transform">
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Transparent Market Note */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-20">
          <FadeIn direction="up">
            <div className="bg-[#fafafa] rounded-3xl p-6 sm:p-10 border border-black/[0.06] flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-capelton-green/10 text-capelton-green flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-capelton-green block">
                  TEXAS COMMERCIAL LAUNCH · {SITE_US_CONFIG.legalName}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight">
                  Established Factory Craftsmanship, Now Serving Texas
                </h2>
                <p className="text-xs sm:text-sm text-[#515154] leading-relaxed">
                  All reference installations pictured above were executed in Mexico by our manufacturing operation. Through {SITE_US_CONFIG.legalName}, we now offer our standardized US product line — 8×20 ft Mobile Office, 8×28 ft Mobile Office, 8×8 ft Portable Booth, and custom builds — with direct delivery coordination across Texas.
                </p>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Modal for Project Detail */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-black/10 shadow-2xl relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-neutral-500 hover:text-black transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-[220px] rounded-2xl overflow-hidden mb-5 bg-neutral-100">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-bold text-capelton-green bg-capelton-green/10 px-3 py-1 rounded-full">
                  {selectedProject.category}
                </span>
                <span className="text-xs text-neutral-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {selectedProject.location}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-black mb-4">
                {selectedProject.title}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-neutral-700 mb-6">
                <div>
                  <h4 className="font-bold text-black mb-1">Operational Need:</h4>
                  <p className="text-[#6e6e73] leading-relaxed">{selectedProject.need}</p>
                </div>
                <div>
                  <h4 className="font-bold text-black mb-1">Capelton Modular Solution:</h4>
                  <p className="text-[#6e6e73] leading-relaxed">{selectedProject.solution}</p>
                </div>
                <div>
                  <h4 className="font-bold text-black mb-1">Deployment Summary:</h4>
                  <p className="text-[#6e6e73] leading-relaxed">{selectedProject.result}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-semibold text-capelton-green inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{selectedProject.statusLabel}</span>
                </span>
                <Link
                  href="/contact"
                  onClick={() => setSelectedProject(null)}
                  className="py-2.5 px-5 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-[#009435] transition-colors shadow-xs"
                >
                  <span>Request a Quote</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Banner */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-black text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl text-center md:text-left z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-capelton-green">
                TEXAS COMMERCIAL DEPLOYMENT
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Ready to Quote a Mobile Workspace for Your Site?
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Send your project requirements via email or schedule a video meeting in Central Time (CT) with our team.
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
