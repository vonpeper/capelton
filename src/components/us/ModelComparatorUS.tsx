"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  Box,
  Layers,
  Scale,
  Users,
  Eye,
  FileText,
  FileDown,
  ChevronDown,
  Mail,
  ShieldCheck,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { US_COMPARATOR_MODELS } from "@/data/us-models";
import { SITE_US_CONFIG } from "@/config/site-us";
import { trackUsPdfDownload } from "@/lib/gtm";

interface ModelComparatorUSProps {
  onSelectModelForQuote?: (modelTitle: string) => void;
}

export default function ModelComparatorUS({ onSelectModelForQuote }: ModelComparatorUSProps) {
  const [modelAId, setModelAId] = useState<string>("8x20-mobile-office");
  const [modelBId, setModelBId] = useState<string>("8x28-mobile-office");
  const [activeTab, setActiveTab] = useState<"specs" | "blueprints">("specs");

  const modelA = US_COMPARATOR_MODELS.find((m) => m.id === modelAId) || US_COMPARATOR_MODELS[0];
  const modelB = US_COMPARATOR_MODELS.find((m) => m.id === modelBId) || US_COMPARATOR_MODELS[1];

  const handleSwap = () => {
    const temp = modelAId;
    setModelAId(modelBId);
    setModelBId(temp);
  };

  const handleQuoteClick = (modelTitle: string) => {
    if (onSelectModelForQuote) {
      onSelectModelForQuote(modelTitle);
      const el = document.getElementById("rfq");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (typeof window !== "undefined") {
      window.location.href = `/contact?model=${encodeURIComponent(modelTitle)}`;
    }
  };

  return (
    <section id="compare" className="py-16 sm:py-24 bg-white text-[#1d1d1f] scroll-mt-20 border-t border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>TECHNICAL MODEL COMPARATOR</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.12] mb-3">
              Compare US Models Side by Side
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              Evaluate exterior dimensions, net usable interior floor area, windows, load capacity, and equipment directly from official US spec sheets.
            </p>
          </div>
        </FadeIn>

        {/* Model Selection Bar */}
        <div className="bg-[#f8f8fa] rounded-2xl p-4 sm:p-6 border border-black/[0.06] mb-8 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            {/* Model A Selector */}
            <div className="md:col-span-5 bg-white rounded-xl p-3 border border-black/[0.08]">
              <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">
                Select Unit A
              </label>
              <div className="relative">
                <select
                  value={modelAId}
                  onChange={(e) => setModelAId(e.target.value)}
                  className="w-full appearance-none bg-transparent font-bold text-sm sm:text-base text-neutral-900 pr-8 py-1 focus:outline-none cursor-pointer"
                >
                  {US_COMPARATOR_MODELS.map((m) => (
                    <option key={m.id} value={m.id} disabled={m.id === modelBId}>
                      {m.title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-neutral-400 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center">
              <button
                type="button"
                onClick={handleSwap}
                className="w-10 h-10 rounded-full bg-white hover:bg-neutral-100 border border-black/10 flex items-center justify-center text-neutral-700 hover:text-black transition-all shadow-xs cursor-pointer group"
                title="Swap Units"
              >
                <ArrowLeftRight className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
              </button>
            </div>

            {/* Model B Selector */}
            <div className="md:col-span-5 bg-white rounded-xl p-3 border border-black/[0.08]">
              <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">
                Select Unit B
              </label>
              <div className="relative">
                <select
                  value={modelBId}
                  onChange={(e) => setModelBId(e.target.value)}
                  className="w-full appearance-none bg-transparent font-bold text-sm sm:text-base text-neutral-900 pr-8 py-1 focus:outline-none cursor-pointer"
                >
                  {US_COMPARATOR_MODELS.map((m) => (
                    <option key={m.id} value={m.id} disabled={m.id === modelAId}>
                      {m.title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-neutral-400 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center justify-center gap-2 mt-4 pt-4 border-t border-black/[0.06]">
            <button
              type="button"
              onClick={() => setActiveTab("specs")}
              className={`py-2 px-4 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "specs"
                  ? "bg-black text-white shadow-xs"
                  : "bg-white text-neutral-600 hover:text-black border border-black/10"
              }`}
            >
              Technical Specifications
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("blueprints")}
              className={`py-2 px-4 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "blueprints"
                  ? "bg-black text-white shadow-xs"
                  : "bg-white text-neutral-600 hover:text-black border border-black/10"
              }`}
            >
              Architectural Floor Plans
            </button>
          </div>
        </div>

        {/* Side-by-Side Product Header Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {[modelA, modelB].map((model) => (
            <div
              key={model.id}
              className="bg-[#fafafa] rounded-2xl p-6 border border-black/[0.08] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-2.5 py-0.5 rounded-full">
                    {model.category}
                  </span>
                  <span className="text-xs font-semibold text-neutral-500">
                    {model.usableAreaSqFt} sq. ft. usable
                  </span>
                </div>

                <div className="relative w-full h-[180px] rounded-xl bg-white mb-4 overflow-hidden flex items-center justify-center p-3 border border-black/[0.04]">
                  <Image
                    src={model.image}
                    alt={model.title}
                    width={400}
                    height={240}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>

                <h3 className="text-lg font-bold text-[#1d1d1f] mb-1">
                  {model.title}
                </h3>
                <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                  {model.bestFor}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-black/[0.06]">
                <Link
                  href={`/models/${model.slug}`}
                  className="py-2.5 px-3 rounded-xl text-xs font-bold text-center text-neutral-800 bg-white hover:bg-neutral-100 border border-black/10 transition-colors flex items-center justify-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5 text-neutral-500" />
                  <span>View Model</span>
                </Link>

                <button
                  type="button"
                  onClick={() => handleQuoteClick(model.title)}
                  className="py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-capelton-green hover:bg-[#009435] transition-colors flex items-center justify-center gap-1.5 cursor-pointer min-w-0 whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>Request a Quote</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Content View: Specs Table vs. Blueprints */}
        {activeTab === "specs" ? (
          <div className="overflow-hidden rounded-2xl border border-black/[0.08] shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-100/80 border-b border-black/[0.08] text-neutral-700 font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th scope="col" className="py-3 px-4 sm:px-6 w-1/3">Specification Parameter</th>
                  <th scope="col" className="py-3 px-4 sm:px-6 w-1/3 text-neutral-900 font-black">{modelA.title}</th>
                  <th scope="col" className="py-3 px-4 sm:px-6 w-1/3 text-neutral-900 font-black">{modelB.title}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                <tr className="bg-white">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>Usable Floor Area (Interior Net)</span>
                  </td>
                  <td className="py-3 px-4 sm:px-6">
                    <span className="font-bold text-capelton-green text-sm sm:text-base block">
                      {modelA.usableAreaSqFt} sq. ft.
                    </span>
                    <span className="text-[11px] text-neutral-500">
                      ({modelA.exteriorFootprintSqFt} sq. ft. exterior footprint)
                    </span>
                  </td>
                  <td className="py-3 px-4 sm:px-6">
                    <span className="font-bold text-capelton-green text-sm sm:text-base block">
                      {modelB.usableAreaSqFt} sq. ft.
                    </span>
                    <span className="text-[11px] text-neutral-500">
                      ({modelB.exteriorFootprintSqFt} sq. ft. exterior footprint)
                    </span>
                  </td>
                </tr>

                <tr className="bg-neutral-50/50">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <Box className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>General Dimensions (Exterior L×W×H)</span>
                  </td>
                  <td className="py-3 px-4 sm:px-6 font-mono text-neutral-700 text-xs sm:text-sm">
                    {modelA.dimensionsImperial}
                  </td>
                  <td className="py-3 px-4 sm:px-6 font-mono text-neutral-700 text-xs sm:text-sm">
                    {modelB.dimensionsImperial}
                  </td>
                </tr>

                <tr className="bg-white">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>Trailer Weight &amp; Load Capacity</span>
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    Weight: {modelA.trailerWeight} · Load: {modelA.loadCapacity}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    Weight: {modelB.trailerWeight} · Load: {modelB.loadCapacity}
                  </td>
                </tr>

                <tr className="bg-neutral-50/50">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>Workstations</span>
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700 font-medium">
                    {modelA.workstations}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700 font-medium">
                    {modelB.workstations}
                  </td>
                </tr>

                <tr className="bg-white">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800">
                    Recommended Occupancy
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700 font-medium">
                    {modelA.recommendedOccupancy}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700 font-medium">
                    {modelB.recommendedOccupancy}
                  </td>
                </tr>

                <tr className="bg-neutral-50/50">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800">
                    Windows &amp; Entry Door
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelA.windows} · {modelA.entryDoors}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelB.windows} · {modelB.entryDoors}
                  </td>
                </tr>

                <tr className="bg-white">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800">
                    Air Conditioning System
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelA.climate}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelB.climate}
                  </td>
                </tr>

                <tr className="bg-neutral-50/50">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800">
                    Electrical &amp; Lighting
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelA.electrical}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelB.electrical}
                  </td>
                </tr>

                <tr className="bg-white">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800">
                    Axles &amp; Leveling Stands
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelA.axles} · {modelA.levelingStands}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelB.axles} · {modelB.levelingStands}
                  </td>
                </tr>

                <tr className="bg-neutral-50/50">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800">
                    Wall Panels &amp; Flooring
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelA.wallMaterials}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700">
                    {modelB.wallMaterials}
                  </td>
                </tr>

                <tr className="bg-white">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>Direct Manufacturer Warranty</span>
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700 text-xs">
                    {modelA.warranty}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-neutral-700 text-xs">
                    {modelB.warranty}
                  </td>
                </tr>

                <tr className="bg-neutral-50/50">
                  <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800 flex items-center gap-1.5">
                    <FileDown className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>Technical Spec Sheet</span>
                  </td>
                  <td className="py-3 px-4 sm:px-6">
                    {modelA.pdfUrl ? (
                      <a
                        href={modelA.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackUsPdfDownload(modelA.pdfUrl!, modelA.title)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-capelton-green hover:underline"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>Download Spec Sheet PDF</span>
                      </a>
                    ) : (
                      <span className="text-xs text-neutral-400">Available upon request</span>
                    )}
                  </td>
                  <td className="py-3 px-4 sm:px-6">
                    {modelB.pdfUrl ? (
                      <a
                        href={modelB.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackUsPdfDownload(modelB.pdfUrl!, modelB.title)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-capelton-green hover:underline"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>Download Spec Sheet PDF</span>
                      </a>
                    ) : (
                      <span className="text-xs text-neutral-400">Available upon request</span>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          /* Blueprints Side by Side */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[modelA, modelB].map((model) => (
              <div
                key={model.id}
                className="bg-[#0f141c] text-white rounded-2xl p-6 border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-capelton-green uppercase">
                      {model.title} FLOOR PLAN
                    </span>
                    <span className="text-xs text-neutral-400">
                      {model.usableAreaSqFt} sq. ft. net
                    </span>
                  </div>

                  <div className="relative w-full h-[240px] sm:h-[300px] rounded-xl bg-neutral-900/80 border border-white/10 flex items-center justify-center p-3 mb-4">
                    <Image
                      src={model.blueprintImage}
                      alt={`${model.title} Floor Plan`}
                      fill
                      sizes="500px"
                      className="object-contain p-2"
                    />
                  </div>

                  <h4 className="text-base font-bold text-white mb-1">
                    {model.title} Layout
                  </h4>
                  <p className="text-xs text-neutral-400 mb-4">
                    {model.bestFor}
                  </p>
                </div>

                {model.pdfUrl && (
                  <a
                    href={model.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackUsPdfDownload(model.pdfUrl!, model.title)}
                    className="py-2.5 px-4 rounded-xl text-xs font-semibold text-neutral-200 bg-white/10 hover:bg-white/15 border border-white/20 transition-all flex items-center justify-center gap-1.5"
                  >
                    <FileDown className="w-3.5 h-3.5 text-capelton-green" />
                    <span>Download {model.title} Spec Sheet PDF</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Bottom Direct Contact & Quote Bar (No Phone Numbers) */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-neutral-50 border border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-capelton-green/10 flex items-center justify-center text-capelton-green shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-neutral-900 block">
                Need Help Selecting the Right Configuration?
              </span>
              <span className="text-xs text-neutral-500 block">
                Request a quote by email or schedule a video meeting in Central Time (CT) with our team.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`mailto:${SITE_US_CONFIG.email}`}
              className="py-2.5 px-4 rounded-full text-xs font-semibold text-neutral-800 bg-white hover:bg-neutral-100 border border-neutral-300 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-capelton-green" />
              <span>{SITE_US_CONFIG.email}</span>
            </a>

            <Link
              href="/contact"
              className="py-2.5 px-5 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-[#009435] transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <span>Request a Quote</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
