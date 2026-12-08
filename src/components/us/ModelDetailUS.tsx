"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Scale,
  Users,
  Layers,
  FileDown,
  ArrowRight,
  CheckCircle2,
  PlusCircle,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Eye,
  FileText,
  Maximize2,
  X,
  ChevronLeft,
  Clock,
  Mail,
} from "lucide-react";
import { USModelDetail } from "@/data/us-models";
import { SITE_US_CONFIG } from "@/config/site-us";
import NavbarUS from "@/components/us/NavbarUS";
import FooterUS from "@/components/us/FooterUS";
import RFQForm from "@/components/us/RFQForm";
import { trackUsPdfDownload } from "@/lib/gtm";

interface ModelDetailUSProps {
  model: USModelDetail;
  relatedModels: USModelDetail[];
}

type VisualTab = "real" | "renders" | "blueprints";

export default function ModelDetailUS({ model, relatedModels }: ModelDetailUSProps) {
  const [selectedModelForQuote, setSelectedModelForQuote] = useState<string>(model.title);

  // Media Tabs: Real Photos, 3D Renders, Architectural Floor Plans
  const [activeTab, setActiveTab] = useState<VisualTab>(
    model.realPhotos && model.realPhotos.length > 0 ? "real" : "renders"
  );
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  // Interactive Layout Selector
  const [selectedLayoutId, setSelectedLayoutId] = useState<string>(
    model.floorPlans && model.floorPlans.length > 0 ? model.floorPlans[0].id : ""
  );

  // Fullscreen Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Specifications Accordion
  const [techSpecsOpen, setTechSpecsOpen] = useState(true);

  const selectedLayout =
    model.floorPlans && model.floorPlans.length > 0
      ? model.floorPlans.find((l) => l.id === selectedLayoutId) || model.floorPlans[0]
      : null;

  const getActiveGallery = (): string[] => {
    if (activeTab === "real") {
      return model.realPhotos && model.realPhotos.length > 0 ? model.realPhotos : model.images;
    }
    if (activeTab === "renders") {
      return model.renders3D && model.renders3D.length > 0 ? model.renders3D : model.images;
    }
    if (activeTab === "blueprints" && selectedLayout) {
      return [selectedLayout.image];
    }
    return model.images;
  };

  const currentGallery = getActiveGallery();
  const currentImage =
    activeTab === "blueprints" && selectedLayout
      ? selectedLayout.image
      : currentGallery[activeMediaIndex] || currentGallery[0] || model.images[0];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % currentGallery.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + currentGallery.length) % currentGallery.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, currentGallery.length]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleSelectModel = (modelTitle: string) => {
    setSelectedModelForQuote(modelTitle);
    const rfqEl = document.getElementById("rfq");
    if (rfqEl) {
      rfqEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-white text-[#1d1d1f] font-kanit antialiased overflow-x-clip selection:bg-capelton-green selection:text-white">
      <NavbarUS />

      {/* Secondary Sticky Model Navigation Bar */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-xl border-b border-black/[0.08] py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0">
            <span className="text-sm sm:text-base font-bold text-[#1d1d1f] truncate">{model.title}</span>
            {!model.isDevelopment && (
              <span className="hidden sm:inline-block text-xs text-[#86868b] border-l border-black/10 pl-3 whitespace-nowrap">
                {model.dimensionsImperial}
              </span>
            )}
            <span className="hidden md:inline-flex items-center text-[10px] font-bold text-capelton-green bg-capelton-green/10 border border-capelton-green/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider shrink-0">
              {model.category}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {model.pdfSheets && model.pdfSheets.length > 0 && (
              <a
                href={model.pdfSheets[0].url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackUsPdfDownload(model.pdfSheets[0].url, model.title)}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors"
              >
                <FileDown className="w-3.5 h-3.5 text-neutral-600" />
                <span>Spec Sheet PDF</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => handleSelectModel(model.title)}
              className="h-8.5 px-4 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-[#009435] transition-all shadow-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>{model.isDevelopment ? "Inquire About Availability" : "Request a Quote"}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16 sm:pb-24">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-[#86868b] mb-6 select-none" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-400 shrink-0" />
          <Link href="/products" className="hover:text-black transition-colors">
            Product Catalog
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-400 shrink-0" />
          <span className="text-neutral-500">{model.category}</span>
          <ChevronRight className="w-3 h-3 text-neutral-400 shrink-0" />
          <span className="font-semibold text-black">{model.title}</span>
        </nav>

        {/* Product Hero Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16 sm:mb-20">
          {/* Left Column: Visual Stage with Tabs and Lightbox Trigger (Col 7) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 select-none">
              {model.realPhotos && model.realPhotos.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("real");
                    setActiveMediaIndex(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeTab === "real"
                      ? "bg-black text-white shadow-xs"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5 text-capelton-green" />
                  <span>Real Photos ({model.realPhotos.length})</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setActiveTab("renders");
                  setActiveMediaIndex(0);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "renders"
                    ? "bg-black text-white shadow-xs"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                <span>3D Renders</span>
              </button>

              {model.floorPlans && model.floorPlans.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("blueprints");
                    setActiveMediaIndex(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeTab === "blueprints"
                      ? "bg-black text-white shadow-xs"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-capelton-green" />
                  <span>Architectural Floor Plans</span>
                </button>
              )}
            </div>

            {/* Interactive Layout Selector */}
            {activeTab === "blueprints" && model.floorPlans && model.floorPlans.length > 1 && (
              <div className="p-3 bg-neutral-100 rounded-2xl border border-black/[0.06] space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 block px-1">
                  Select Floor Plan Configuration:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {model.floorPlans.map((layout) => {
                    const isSelected = layout.id === selectedLayoutId;
                    return (
                      <button
                        key={layout.id}
                        type="button"
                        onClick={() => setSelectedLayoutId(layout.id)}
                        className={`p-2.5 rounded-xl text-left transition-all border cursor-pointer ${
                          isSelected
                            ? "bg-white border-capelton-green shadow-xs"
                            : "bg-white/60 hover:bg-white border-transparent text-neutral-700"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-xs text-neutral-900 block truncate">
                            {layout.name}
                          </span>
                          {isSelected && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                          )}
                        </div>
                        <span className="text-[11px] text-neutral-500 block line-clamp-1">
                          {layout.capacity} · {layout.acSystems} A/C · {layout.windows}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Main Stage Image with Lightbox Zoom Trigger */}
            <div
              onClick={() => openLightbox(activeMediaIndex)}
              className="group relative w-full h-[300px] sm:h-[420px] md:h-[460px] rounded-2xl bg-[#f8f8fa] border border-black/[0.06] overflow-hidden flex items-center justify-center p-4 sm:p-6 shadow-xs select-none cursor-pointer"
              title="Click to zoom and inspect materials and finishes"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={currentImage}
                  alt={model.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                  className="object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-transform duration-300 group-hover:scale-102"
                />
              </div>

              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md border border-black/10 text-[10px] font-mono font-semibold text-neutral-700 flex items-center gap-1.5">
                <span>
                  {activeTab === "real"
                    ? "FIELD PHOTOGRAPHY · FACTORY FINISHES"
                    : activeTab === "blueprints"
                    ? selectedLayout?.name.toUpperCase() || "FLOOR PLAN LAYOUT"
                    : `${model.title.toUpperCase()} · 3D RENDER`}
                </span>
              </div>

              <div className="absolute bottom-3 right-3 bg-white/90 hover:bg-white backdrop-blur-md p-2 rounded-lg border border-black/10 text-neutral-700 hover:text-black transition-all shadow-xs flex items-center gap-1 text-xs font-semibold">
                <Maximize2 className="w-3.5 h-3.5 text-capelton-green" />
                <span className="hidden sm:inline">Zoom</span>
              </div>
            </div>

            {/* Thumbnail Row */}
            {currentGallery.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-2 select-none scrollbar-thin">
                {currentGallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveMediaIndex(idx)}
                    className={`relative w-20 sm:w-24 h-14 sm:h-16 rounded-xl border bg-neutral-50 overflow-hidden shrink-0 transition-all cursor-pointer ${
                      activeMediaIndex === idx
                        ? "border-capelton-green ring-2 ring-capelton-green/20"
                        : "border-black/[0.08] hover:border-black/30"
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`${model.title} view ${idx + 1}`}
                      fill
                      sizes="96px"
                      className="object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Key Specifications & Conversion Box (Col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 border border-capelton-green/20 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
                <span>{model.category} · CAPELTON US</span>
              </div>

              {model.isDevelopment && (
                <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
                  <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Currently in Development - Inquire About Availability</span>
                </div>
              )}

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-tight mb-3">
                {model.title}
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {model.tagline}
              </p>
            </div>

            {/* Core Metric Badges Grid (Strict PDF Specs) */}
            <div className="space-y-2 py-4 border-y border-black/[0.08]">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-neutral-50 border border-black/[0.05]">
                  <div className="flex items-center gap-1.5 text-neutral-500 mb-1">
                    <Box className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span className="font-medium">Exterior Dimensions</span>
                  </div>
                  <div className="font-bold text-[#1d1d1f] text-sm">
                    {model.dimensionsImperial}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-50 border border-black/[0.05]">
                  <div className="flex items-center gap-1.5 text-neutral-500 mb-1">
                    <Layers className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span className="font-medium">Usable Floor Area</span>
                  </div>
                  <div className="font-bold text-capelton-green text-sm">
                    {model.usableAreaSqFt ? `${model.usableAreaSqFt} sq. ft. (net)` : "In Development"}
                  </div>
                  {model.exteriorFootprintSqFt && (
                    <span className="text-[10px] text-neutral-400 font-mono">
                      {model.exteriorFootprintSqFt} sq. ft. exterior footprint
                    </span>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-neutral-50 border border-black/[0.05]">
                  <div className="flex items-center gap-1.5 text-neutral-500 mb-1">
                    <Scale className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span className="font-medium">Trailer Weight / Load</span>
                  </div>
                  <div className="font-bold text-[#1d1d1f] text-sm">
                    {model.weightLabel}
                  </div>
                  <span className="text-[10px] text-neutral-400 font-mono block">
                    Load: {model.payloadLabel}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-neutral-50 border border-black/[0.05]">
                  <div className="flex items-center gap-1.5 text-neutral-500 mb-1">
                    <Users className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span className="font-medium">Occupancy &amp; Windows</span>
                  </div>
                  <div className="font-bold text-[#1d1d1f] text-sm">
                    {model.isDevelopment ? "In Development" : model.capacity.split("·")[0].trim()}
                  </div>
                  <span className="text-[10px] text-neutral-500 font-mono block mt-0.5">
                    {model.windowsSpec}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-neutral-500 italic px-1 pt-1">
                * {model.occupancyNote}
              </p>
            </div>

            {/* Primary B2B Action Buttons (Zero Phone / Zero Direct Call) */}
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => handleSelectModel(model.title)}
                className="w-full h-12 rounded-full text-xs sm:text-sm font-bold text-white bg-capelton-green hover:bg-[#009435] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>{model.isDevelopment ? "Inquire About Availability" : "Request a Quote"}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <a
                href={`mailto:${SITE_US_CONFIG.email}?subject=${encodeURIComponent(`Quote Inquiry: ${model.title}`)}`}
                className="w-full h-10 px-4 rounded-full text-xs font-semibold text-neutral-800 bg-white hover:bg-neutral-50 border border-neutral-300 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                <span>Email {SITE_US_CONFIG.email}</span>
              </a>
            </div>

            {/* Official PDF Submittals List */}
            {model.pdfSheets && model.pdfSheets.length > 0 && (
              <div className="p-4 rounded-2xl bg-neutral-50 border border-black/[0.06] text-left">
                <div className="flex items-center gap-2 mb-2">
                  <FileDown className="w-4 h-4 text-capelton-green" />
                  <span className="text-xs font-bold text-[#1d1d1f] uppercase tracking-wider">
                    Official Spec Sheets (PDF)
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500 mb-3 leading-relaxed">
                  Download official US specification sheets for each available layout:
                </p>
                <div className="space-y-1.5">
                  {model.pdfSheets.map((sheet, sIdx) => (
                    <a
                      key={sIdx}
                      href={sheet.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackUsPdfDownload(sheet.url, model.title)}
                      className="flex items-center justify-between p-2 rounded-lg bg-white border border-black/[0.05] hover:border-capelton-green/40 hover:bg-capelton-green/[0.04] transition-all text-xs font-medium text-neutral-800 group"
                    >
                      <span className="truncate group-hover:text-capelton-green">{sheet.label}</span>
                      <span className="text-[10px] text-neutral-400 font-mono uppercase shrink-0 flex items-center gap-1">
                        <span>PDF</span>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Overview Paragraph */}
        <div className="mb-16 max-w-4xl">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1d1d1f] mb-3">
            Overview
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed">
            {model.overview}
          </p>
        </div>

        {/* Standard Equipment vs. Optional Equipment OR In-Development Notice */}
        {model.isDevelopment ? (
          <div className="mb-16 sm:mb-20 rounded-3xl p-6 sm:p-10 bg-amber-50/70 border border-amber-200/80">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300/60">
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                  <span>Currently in Development - Inquire About Availability</span>
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1d1d1f]">
                  Preliminary Concept — Final US Specifications Pending Release
                </h2>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                  Final dimensions, interior plumbing/electrical layouts, equipment counts, and warranty documentation for the {model.title} are currently being finalized for the Texas and US market. No final specification sheet is published yet.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectModel(model.title)}
                className="py-3 px-6 rounded-full text-xs font-bold text-white bg-black hover:bg-capelton-green transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <span>Inquire About Availability</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-16 sm:mb-20">
              <div className="mb-8">
                <span className="text-xs uppercase font-bold tracking-widest text-capelton-green block mb-1">
                  EQUIPMENT &amp; SPECIFICATIONS
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
                  Standard Equipment &amp; Additional Options
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-[#fafafa] rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-xs">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/[0.06]">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-capelton-green/10 flex items-center justify-center text-capelton-green">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-bold text-neutral-900">
                        Standard Equipment
                      </h3>
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-capelton-green bg-capelton-green/10 px-2.5 py-0.5 rounded-full">
                      Included
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 mb-5 leading-relaxed">
                    Standard factory components specified in our published US product sheets:
                  </p>

                  <div className="space-y-3">
                    {model.standardEquipment.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-800">
                        <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#fafafa] rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-xs">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/[0.06]">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-neutral-700">
                        <PlusCircle className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-bold text-neutral-900">
                        Optional Equipment
                      </h3>
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-600 bg-black/5 px-2.5 py-0.5 rounded-full">
                      Upon Request
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 mb-5 leading-relaxed">
                    Additional equipment options available to tailor the unit to your operation:
                  </p>

                  <div className="space-y-3">
                    {model.optionalEquipment.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-800">
                        <PlusCircle className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Specifications Accordion Table */}
            <div className="mb-16 sm:mb-20">
              <div className="bg-[#fafafa] border border-black/[0.06] rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-200">
                <button
                  type="button"
                  onClick={() => setTechSpecsOpen((prev) => !prev)}
                  className="w-full p-6 sm:p-8 flex items-center justify-between text-left hover:bg-black/[0.015] transition-colors cursor-pointer select-none group"
                  aria-expanded={techSpecsOpen}
                >
                  <div className="pr-4">
                    <span className="text-xs uppercase font-bold tracking-widest text-capelton-green block mb-1">
                      TECHNICAL DATA SHEET
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1d1d1f] tracking-tight">
                      Technical Specifications
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                      Matched directly to published Capelton US product specification PDFs.
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-black/5 group-hover:bg-black/10 flex items-center justify-center text-neutral-700 transition-colors shrink-0">
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${
                        techSpecsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    techSpecsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-6 sm:p-8 pt-2 sm:pt-2 border-t border-black/[0.06]">
                      <div className="overflow-hidden rounded-2xl border border-black/[0.08] shadow-2xs">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead className="bg-neutral-100/70 border-b border-black/[0.08] text-neutral-600 font-bold uppercase tracking-wider text-[11px]">
                            <tr>
                              <th scope="col" className="py-3 px-4 sm:px-6 w-1/3">Parameter</th>
                              <th scope="col" className="py-3 px-4 sm:px-6 w-2/3">Specification</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/[0.05]">
                            {model.techSpecs.map((spec, tIdx) => (
                              <tr key={tIdx} className={tIdx % 2 === 0 ? "bg-white" : "bg-neutral-50/50"}>
                                <td className="py-3 px-4 sm:px-6 font-semibold text-neutral-800">{spec.label}</td>
                                <td className="py-3 px-4 sm:px-6 text-neutral-600 font-mono text-xs sm:text-sm">{spec.value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <p className="text-[11px] text-neutral-500 italic mt-3">
                        * {model.occupancyNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Full-Width Architectural Floor Plan Section */}
        {selectedLayout && !model.isDevelopment && (
          <div className="mb-16 sm:mb-20 bg-[#0f141c] text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden border border-white/10 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 relative z-10">
              <div className="max-w-2xl">
                <span className="text-xs uppercase font-bold tracking-widest text-capelton-green block mb-1">
                  ARCHITECTURAL FLOOR PLAN
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {model.title} — {selectedLayout.name}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                  {selectedLayout.description}
                </p>
              </div>

              {model.floorPlans.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {model.floorPlans.map((layout) => (
                    <button
                      key={layout.id}
                      type="button"
                      onClick={() => setSelectedLayoutId(layout.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        layout.id === selectedLayoutId
                          ? "bg-capelton-green text-white"
                          : "bg-white/10 text-neutral-300 hover:bg-white/20"
                      }`}
                    >
                      {layout.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative w-full h-[260px] sm:h-[380px] md:h-[440px] rounded-2xl bg-neutral-900/60 border border-white/10 flex items-center justify-center p-4 z-10">
              <Image
                src={selectedLayout.image}
                alt={`${model.title} ${selectedLayout.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-contain filter drop-shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
              />
            </div>

            {/* Layout-Specific Certified Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 mt-5 relative z-10 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-neutral-400 uppercase block">Workstations</span>
                <span className="font-bold text-white">{selectedLayout.workstations}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-neutral-400 uppercase block">Windows</span>
                <span className="font-bold text-white">{selectedLayout.windows}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-neutral-400 uppercase block">A/C Systems</span>
                <span className="font-bold text-white">{selectedLayout.acSystems || "TBD"}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-neutral-400 uppercase block">LED Fixtures</span>
                <span className="font-bold text-white">{selectedLayout.ledFixtures}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-neutral-400 uppercase block">Occupancy</span>
                <span className="font-bold text-capelton-green">{selectedLayout.capacity}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-neutral-400 uppercase block">Load Capacity</span>
                <span className="font-bold text-white">{selectedLayout.loadCapacity || "N/A"}</span>
              </div>
            </div>

            {selectedLayout.pdfUrl && (
              <div className="mt-6 flex justify-end relative z-10">
                <a
                  href={selectedLayout.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackUsPdfDownload(selectedLayout.pdfUrl!, `${model.title} ${selectedLayout.name}`)}
                  className="py-2.5 px-5 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-[#009435] transition-colors flex items-center gap-2"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download {selectedLayout.name} Spec Sheet (PDF)</span>
                </a>
              </div>
            )}
          </div>
        )}

        {/* Related US Models Grid */}
        {relatedModels.length > 0 && (
          <div className="mb-16 sm:mb-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-capelton-green block mb-1">
                  PRODUCT CATALOG
                </span>
                <h3 className="text-2xl font-bold text-[#1d1d1f]">
                  Other US Configurations
                </h3>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-capelton-green hover:underline flex items-center gap-1"
              >
                <span>View Full Catalog</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedModels.map((rel) => (
                <div
                  key={rel.slug}
                  className="bg-white rounded-2xl p-6 border border-black/[0.06] hover:border-black/20 hover:shadow-md transition-all flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-2.5 py-0.5 rounded-full">
                        {rel.category}
                      </span>
                      {rel.usableAreaSqFt && (
                        <span className="text-xs font-semibold text-neutral-500">
                          {rel.usableAreaSqFt} sq. ft. net
                        </span>
                      )}
                    </div>

                    <div className="relative w-full h-36 rounded-xl bg-neutral-50 mb-4 overflow-hidden flex items-center justify-center p-2 border border-black/[0.04]">
                      <Image
                        src={rel.images[0] || "/images/models/cm8m.webp"}
                        alt={rel.title}
                        fill
                        sizes="300px"
                        className="object-contain p-2 group-hover:scale-105 transition-transform"
                      />
                    </div>

                    <h4 className="text-base font-bold text-[#1d1d1f] mb-1">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-neutral-500 line-clamp-2 mb-4 leading-relaxed">
                      {rel.tagline}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/[0.06]">
                    <Link
                      href={`/models/${rel.slug}`}
                      className="py-2 px-2.5 sm:px-3 rounded-full text-[11px] sm:text-xs font-semibold text-center text-neutral-800 bg-neutral-100 hover:bg-neutral-200 transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                      <span>View Model</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleSelectModel(rel.title)}
                      className="py-2 px-2.5 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold text-center text-white bg-capelton-green hover:bg-[#009435] transition-colors cursor-pointer min-w-0 whitespace-nowrap flex items-center justify-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span>{rel.isDevelopment ? "Inquire" : "Request a Quote"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Embedded Dual RFQ Form Section */}
        <div id="rfq" className="scroll-mt-24 pt-4">
          <RFQForm
            selectedModelCode={selectedModelForQuote}
            onModelChange={setSelectedModelForQuote}
          />
        </div>
      </main>

      <FooterUS />

      {/* Interactive Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 animate-fadeIn select-none"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="flex items-center justify-between text-white max-w-7xl mx-auto w-full z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-xs font-mono text-capelton-green uppercase tracking-wider block">
                {model.title} · HIGH-RESOLUTION VIEWER
              </span>
              <span className="text-sm sm:text-base font-bold text-neutral-200">
                {activeTab === "real"
                  ? "Real Operational Photography"
                  : activeTab === "blueprints"
                  ? "Architectural Floor Plan"
                  : "3D Render & Exterior Elevation"}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              title="Close (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-7xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {currentGallery.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIndex((prev) => (prev - 1 + currentGallery.length) % currentGallery.length)}
                className="absolute left-2 sm:left-4 z-20 w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer"
                title="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="relative w-full h-[60vh] sm:h-[75vh]">
              <Image
                src={currentGallery[lightboxIndex] || currentImage}
                alt={`${model.title} magnified view`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            {currentGallery.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIndex((prev) => (prev + 1) % currentGallery.length)}
                className="absolute right-2 sm:right-4 z-20 w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer"
                title="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          <div
            className="max-w-7xl mx-auto w-full text-center text-xs text-neutral-400 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-2 text-neutral-300 font-medium">
              Image {lightboxIndex + 1} of {currentGallery.length} — Steel structural framing, 3&quot; pre-painted steel wall panels, and SPC rigid core interior finishes.
            </p>
            <span className="text-[11px] text-neutral-500">
              Press [ESC] to exit or use arrow keys to navigate.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
