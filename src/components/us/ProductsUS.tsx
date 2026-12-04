"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileDown,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import NavbarUS from "@/components/us/NavbarUS";
import FooterUS from "@/components/us/FooterUS";
import ModelComparatorUS from "@/components/us/ModelComparatorUS";
import { US_MODELS } from "@/data/us-models";
import { trackUsPdfDownload } from "@/lib/gtm";

const CATEGORIES = [
  { id: "all", label: "All Workspaces" },
  { id: "Mobile Offices", label: "Mobile Offices" },
  { id: "Portable Booths", label: "Portable Booths" },
  { id: "Restroom Units", label: "Restroom Units" },
];

export default function ProductsUS() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredModels =
    selectedCategory === "all"
      ? US_MODELS
      : US_MODELS.filter((m) => m.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] flex flex-col">
      <NavbarUS />

      <main className="flex-grow pt-24 sm:pt-28 pb-16">
        {/* Header Hero */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center pt-8 pb-10 sm:pb-12">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>PRODUCT CATALOG</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1] mb-4 max-w-4xl mx-auto">
              Product Catalog
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-[#6e6e73] max-w-2xl mx-auto font-normal leading-relaxed">
              Mobile offices, portable booths, and modular solutions backed by official imperial specifications for commercial and jobsite operations in Texas.
            </p>
          </FadeIn>
        </section>

        {/* Category Filters */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-neutral-100 rounded-2xl max-w-xl mx-auto border border-black/[0.04]">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-black shadow-xs"
                      : "text-neutral-600 hover:text-black hover:bg-white/50"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Models Catalog Grid */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredModels.map((model, idx) => (
              <FadeIn key={model.slug} direction="up" delay={idx * 60}>
                <div className="bg-[#fafafa] rounded-3xl p-6 sm:p-8 border border-black/[0.06] hover:border-black/20 hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group">
                  <div>
                    {/* Header: Category & Layout Count */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-3 py-1 rounded-full">
                        {model.category}
                      </span>
                      {!model.isDevelopment && (
                        <span className="text-xs font-semibold text-[#6e6e73] bg-black/[0.04] px-2.5 py-1 rounded-md">
                          {model.floorPlans.length > 1
                            ? `${model.floorPlans.length} Layouts Available`
                            : "Standard Layout"}
                        </span>
                      )}
                    </div>

                    {/* Development Flag if applicable */}
                    {model.isDevelopment && (
                      <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-md">
                        <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>Currently in Development - Inquire About Availability</span>
                      </div>
                    )}

                    {/* Image Stage */}
                    <div className="relative w-full h-[220px] sm:h-[280px] rounded-2xl bg-white mb-5 overflow-hidden flex items-center justify-center p-4 border border-black/[0.04] shadow-2xs">
                      <Image
                        src={model.images[0]}
                        alt={model.title}
                        width={600}
                        height={380}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    {/* Title & Tagline */}
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1d1d1f] mb-2 leading-snug">
                      {model.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6e6e73] mb-6 leading-relaxed">
                      {model.tagline}
                    </p>

                    {/* Specifications Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-2xl bg-white border border-black/[0.04] mb-6 text-xs shadow-2xs">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-neutral-400 block">
                          Exterior
                        </span>
                        <span className="font-bold text-neutral-900 block truncate">
                          {model.isDevelopment ? "In Dev" : model.dimensionsImperial}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-mono text-neutral-400 block">
                          Usable Area
                        </span>
                        <span className="font-bold text-neutral-900 block">
                          {model.usableAreaSqFt ? `${model.usableAreaSqFt} sq. ft.` : "TBD"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-mono text-neutral-400 block">
                          Windows
                        </span>
                        <span className="font-bold text-neutral-900 block truncate">
                          {model.windowsSpec}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-mono text-neutral-400 block">
                          Occupancy
                        </span>
                        <span className="font-bold text-capelton-green block truncate">
                          {model.isDevelopment ? "Inquire" : model.capacity.split("·")[0].trim()}
                        </span>
                      </div>
                    </div>

                    {/* Key Specifications Bullet Points */}
                    <div className="space-y-2 mb-6">
                      {model.features.slice(0, 4).map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 text-xs text-neutral-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/models/${model.slug}`}
                        className="py-2.5 px-4 rounded-xl text-xs font-bold text-black bg-white hover:bg-neutral-100 border border-black/10 transition-colors flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5 text-neutral-500" />
                        <span>View Model</span>
                      </Link>

                      {model.pdfSheets.length > 0 && (
                        <a
                          href={model.pdfSheets[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackUsPdfDownload(model.pdfSheets[0].url, model.title)}
                          className="py-2.5 px-3 rounded-xl text-xs font-semibold text-neutral-700 hover:text-black hover:bg-black/5 transition-colors flex items-center gap-1"
                          title="Download Spec Sheet PDF"
                        >
                          <FileDown className="w-3.5 h-3.5 text-capelton-green" />
                          <span className="hidden sm:inline">PDF</span>
                        </a>
                      )}
                    </div>

                    {model.isDevelopment ? (
                      <Link
                        href={`/contact?model=${encodeURIComponent(model.title)}`}
                        className="py-2.5 px-3.5 sm:px-4 rounded-xl text-xs font-bold text-white bg-black hover:bg-capelton-green transition-colors flex items-center gap-1.5 shadow-xs whitespace-nowrap"
                      >
                        <span>Inquire About Availability</span>
                        <ArrowRight className="w-3 h-3 shrink-0" />
                      </Link>
                    ) : (
                      <Link
                        href={`/contact?model=${encodeURIComponent(model.title)}`}
                        className="py-2.5 px-3.5 sm:px-4 rounded-xl text-xs font-bold text-white bg-capelton-green hover:bg-[#009435] transition-colors flex items-center gap-1.5 shadow-xs whitespace-nowrap"
                      >
                        <span>Request a Quote</span>
                        <ArrowRight className="w-3 h-3 shrink-0" />
                      </Link>
                    )}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Technical Model Comparator Section */}
        <ModelComparatorUS />

        {/* Custom Builds Banner */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-16">
          <div className="bg-[#fafafa] rounded-3xl p-8 sm:p-12 border border-black/[0.06] flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-capelton-green">
                NEED A CUSTOM CONFIGURATION?
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
                Custom Modular Builds
              </h2>
              <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                Need tailored dimensions, interior partitions, restroom layouts, or specific electrical setups? Tell us about your operational requirements.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <Link
                href="/custom-builds"
                className="py-3 px-6 rounded-full text-xs font-bold text-white bg-black hover:bg-neutral-800 transition-colors flex items-center gap-2 whitespace-nowrap shadow-sm"
              >
                <span>Explore Custom Builds</span>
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
