"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Users,
  Layers,
  FileText,
  Eye,
  Clock,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { US_MODELS, USModelDetail } from "@/data/us-models";

export type USModel = USModelDetail;
export const US_MODELS_DATA: USModelDetail[] = US_MODELS;

interface ModelsCatalogUSProps {
  onSelectModelForQuote: (modelTitle: string) => void;
}

export default function ModelsCatalogUS({ onSelectModelForQuote }: ModelsCatalogUSProps) {
  return (
    <section id="models" className="py-16 sm:py-24 bg-[#fafafa] text-[#1d1d1f] scroll-mt-20 border-t border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>PRODUCT CATALOG</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.12] mb-3">
              Mobile Solutions for Your Operation
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              Standardized modular configurations engineered for jobsite operations in Texas, backed by published imperial product specifications.
            </p>
          </div>
        </FadeIn>

        {/* 4 Core Solutions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6">
          {US_MODELS_DATA.map((model, idx) => (
            <FadeIn key={model.slug} direction="up" delay={idx * 80}>
              <div className="bg-white rounded-2xl p-5 xl:p-6 border border-black/[0.06] hover:border-black/20 hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group">
                <div>
                  {/* Category Pill & Layout Indicator */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-2.5 py-0.5 rounded-full">
                      {model.category}
                    </span>
                    {!model.isDevelopment && model.floorPlans.length > 1 && (
                      <span className="text-[10px] font-semibold text-[#6e6e73]">
                        {model.floorPlans.length} Layouts
                      </span>
                    )}
                  </div>

                  {/* Development Flag if applicable */}
                  {model.isDevelopment && (
                    <div className="mb-2 inline-flex items-center gap-1 text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-md">
                      <Clock className="w-3 h-3 text-amber-600 shrink-0" />
                      <span>Currently in Development - Inquire About Availability</span>
                    </div>
                  )}

                  {/* Model Image Stage */}
                  <div className="relative w-full h-[160px] sm:h-[180px] rounded-xl bg-neutral-50 mb-4 overflow-hidden flex items-center justify-center p-3 border border-black/[0.04]">
                    <Image
                      src={model.images[0]}
                      alt={model.title}
                      width={400}
                      height={260}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-[#1d1d1f] mb-3 leading-snug">
                    {model.title}
                  </h3>

                  {/* Core Dimensions & Capacity */}
                  <div className="space-y-2 py-3 border-y border-black/[0.06] mb-4 text-xs text-[#515154]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-neutral-500 font-medium">
                        <Box className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                        <span>Exterior:</span>
                      </span>
                      <span className="font-semibold text-neutral-900 truncate">
                        {model.isDevelopment ? "In Development" : model.dimensionsImperial}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-neutral-500 font-medium">
                        <Layers className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                        <span>Usable Floor Area:</span>
                      </span>
                      <span className="font-bold text-capelton-green truncate">
                        {model.usableAreaSqFt ? `${model.usableAreaSqFt} sq. ft. (net)` : "In Development"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-neutral-500 font-medium">
                        <Users className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                        <span>Occupancy:</span>
                      </span>
                      <span className="font-semibold text-neutral-900 truncate">
                        {model.isDevelopment ? "Inquire" : model.capacity.split("·")[0].trim()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Conversion Actions */}
                <div className="pt-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/models/${model.slug}`}
                      className="py-2.5 px-2 sm:px-3 rounded-full text-[11px] sm:text-xs font-semibold text-center text-[#1d1d1f] bg-black/[0.04] hover:bg-black/[0.08] border border-black/10 transition-all flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer shadow-2xs hover:shadow-xs min-w-0"
                      title={`View specifications for ${model.title}`}
                    >
                      <Eye className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                      <span>View Model</span>
                    </Link>

                    {model.isDevelopment ? (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectModelForQuote(model.title);
                          const el = document.getElementById("rfq");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="py-2.5 px-2 sm:px-2.5 rounded-full text-[10px] sm:text-[11px] font-bold text-white bg-black hover:bg-capelton-green transition-all shadow-xs flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap min-w-0"
                        title="Inquire About Availability"
                      >
                        <span className="truncate">Inquire About Availability</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectModelForQuote(model.title);
                          const el = document.getElementById("rfq");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="py-2.5 px-2 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold text-white bg-capelton-green hover:bg-[#009435] transition-all shadow-xs flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap min-w-0"
                        title={`Request a quote for ${model.title}`}
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span>Request a Quote</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
