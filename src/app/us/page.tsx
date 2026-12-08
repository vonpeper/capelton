"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import NavbarUS from "@/components/us/NavbarUS";
import HeroUS from "@/components/us/HeroUS";
import ModelsCatalogUS from "@/components/us/ModelsCatalogUS";
import CustomBuildsHomeSectionUS from "@/components/us/CustomBuildsHomeSectionUS";
import ClientsUS from "@/components/us/ClientsUS";
import ModelComparatorUS from "@/components/us/ModelComparatorUS";
import AcquisitionLogisticsUS from "@/components/us/AcquisitionLogisticsUS";
import RFQForm from "@/components/us/RFQForm";
import FooterUS from "@/components/us/FooterUS";
import FadeIn from "@/components/FadeIn";
import { SITE_US_CONFIG } from "@/config/site-us";

export default function USLandingPage() {
  const [selectedModelForQuote, setSelectedModelForQuote] = useState<string>("8×20 ft Mobile Office");

  useEffect(() => {
    if (typeof window !== "undefined") {
      document.title = "Capelton US | Heavy-Duty Mobile Offices & Modular Workspaces for Texas";
    }
  }, []);

  const handleSelectModel = (modelTitle: string) => {
    setSelectedModelForQuote(modelTitle);
  };

  return (
    <div className="relative min-h-screen bg-white text-[#1d1d1f] font-kanit antialiased overflow-x-clip selection:bg-capelton-green selection:text-white">
      {/* 1. Dedicated US Navigation Header */}
      <NavbarUS />

      {/* 2. Hero Section */}
      <HeroUS />

      {/* 3. Product Catalog (Standardized Solutions) */}
      <ModelsCatalogUS onSelectModelForQuote={handleSelectModel} />

      {/* 4. Prominent Custom Builds / Custom Design Showcase */}
      <CustomBuildsHomeSectionUS onSelectCustomProject={handleSelectModel} />

      {/* 5. Manufacturing Track Record (Mexico Portfolio) */}
      <ClientsUS />

      {/* 6. Technical Model Comparator Side-by-Side (Published PDF Specs) */}
      <ModelComparatorUS onSelectModelForQuote={handleSelectModel} />

      {/* 7. Direct Purchase, Custom Builds & Texas Logistics */}
      <AcquisitionLogisticsUS onSelectOptionForQuote={handleSelectModel} />

      {/* 8. Brief About Intro linking to /about */}
      <section className="py-14 sm:py-20 bg-[#fafafa] text-[#1d1d1f] border-t border-black/[0.05]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-black/[0.06] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xs">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-capelton-green">
                  <Building2 className="w-4 h-4" />
                  <span>ABOUT {SITE_US_CONFIG.legalName}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1d1d1f] leading-snug">
                  Direct-from-Factory Mobile Workspaces Built for Commercial Operations
                </h2>
                <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                  {SITE_US_CONFIG.legalName} delivers steel-framed, insulated mobile offices and portable booths built to transparent specifications, with commercial sales and delivery coordination focused on Texas.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 py-3 px-6 rounded-full text-xs font-bold text-white bg-black hover:bg-neutral-800 transition-colors shrink-0 whitespace-nowrap"
              >
                <span>About Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 9. Dual-Channel Interactive RFQ Form (Email or Video Meeting) */}
      <RFQForm selectedModelCode={selectedModelForQuote} onModelChange={setSelectedModelForQuote} />

      {/* 10. Dedicated US Corporate Footer */}
      <FooterUS />
    </div>
  );
}
