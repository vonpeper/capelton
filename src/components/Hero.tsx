"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Factory, MessageCircle, PencilRuler, Truck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import HeroFlagshipShowcase from "@/components/HeroFlagshipShowcase";
import { getCommercialWhatsAppUrl } from "@/lib/data";
import { sendGTMEvent } from "@/lib/gtm";

export default function Hero() {
  const { t, language } = useLanguage();

  const ventaWaUrl = getCommercialWhatsAppUrl("venta", language);
  const rentaWaUrl = getCommercialWhatsAppUrl("renta", language);

  const pillars = [
    {
      icon: Factory,
      label: t("Fabricantes directos", "Direct Manufacturers"),
    },
    {
      icon: PencilRuler,
      label: t("Diseño a la medida", "Custom Design"),
    },
    {
      icon: Truck,
      label: t("Envíos nacionales", "Nationwide Shipping"),
    },
  ];

  return (
    <section
      aria-label={t("Presentación principal CAPELTON", "CAPELTON Hero Showcase")}
      className="relative flex flex-col items-center justify-start bg-white overflow-hidden w-full max-w-full pt-[84px] sm:pt-24 lg:pt-28 border-b border-black/[0.06]"
    >
      {/* Subtle Clean Studio Horizon Glow (Non-distracting) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none w-full max-w-full [contain:paint_layout]">
        <div className="absolute top-6 inset-x-0 w-full h-[460px] sm:h-[620px] bg-[radial-gradient(ellipse_75%_55%_at_45%_45%,rgba(0,177,64,0.09),rgba(0,177,64,0.02)_65%,transparent_100%)] blur-[90px]" />
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Top Visual Hierarchy: Balanced Logo -> Dominant H1 -> Subtitle */}
        <div className="w-full flex flex-col items-center text-center mb-2 sm:mb-4 lg:mb-5">
          <Image
            src="/images/logo-capelton-nav.webp"
            alt="CAPELTON"
            width={160}
            height={26}
            priority
            className="h-[18px] sm:h-5 md:h-6 w-auto object-contain mb-1.5 sm:mb-2"
          />

          <h1 className="text-[clamp(1.85rem,7.2vw,4.75rem)] font-bold tracking-tight text-[#1d1d1f] uppercase leading-[1.03] mb-1 sm:mb-1.5 font-kanit">
            {t("OFICINAS MÓVILES", "MOBILE OFFICES")}
          </h1>

          <p className="text-sm sm:text-xl md:text-2xl font-normal text-[#515154] tracking-tight leading-snug">
            {t("y Espacios modulares a la medida", "and Custom Modular Spaces")}
          </p>
        </div>

        {/* Product Protagonist (Center/Left) + Equal-Weight Commercial CTAs (Right / Above Fold Mobile) */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-3 sm:gap-5 lg:gap-8 pb-4 sm:pb-6 lg:pb-8">
          {/* Center/Left: CAPELTON Flagship Unit */}
          <div className="md:col-span-8 lg:col-span-8 flex items-center justify-center">
            <HeroFlagshipShowcase />
          </div>

          {/* Right (Desktop) / Immediately Visible Below Unit Above-the-Fold (Mobile): VENTA & RENTA */}
          <div className="md:col-span-4 lg:col-span-4 flex flex-col items-center md:items-stretch justify-center w-full">
            <div
              data-hero-ctas="true"
              className="grid grid-cols-2 md:grid-cols-1 gap-2.5 sm:gap-3.5 w-full max-w-[420px] md:max-w-[320px] select-none"
            >
              {/* Button 1: VENTA (Institutional Capelton Green #00B140) */}
              <a
                href={ventaWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-department="ventas"
                data-tracking-context="hero_cta_venta"
                onClick={() =>
                  sendGTMEvent("cta_hero_venta", {
                    department: "ventas",
                    channel: "whatsapp",
                  })
                }
                title={t("WhatsApp Ventas: 55 2964 0104", "WhatsApp Sales: +52 55 2964 0104")}
                className="group w-full h-12 sm:h-14 md:h-[60px] px-3.5 sm:px-6 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white font-bold text-sm sm:text-base tracking-wide transition-all duration-200 shadow-[0_6px_22px_rgba(0,177,64,0.32)] hover:shadow-[0_10px_28px_rgba(0,177,64,0.45)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="flex items-center gap-2 sm:gap-2.5">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-white shrink-0" />
                  <span>{t("VENTA", "BUY")}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-white/90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </a>

              {/* Button 2: RENTA (High-Contrast Deep Charcoal/Black #111827, Equal Visual Weight) */}
              <a
                href={rentaWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-department="rentas"
                data-tracking-context="hero_cta_renta"
                onClick={() =>
                  sendGTMEvent("cta_hero_renta", {
                    department: "rentas",
                    channel: "whatsapp",
                  })
                }
                title={t("WhatsApp Rentas: 55 2964 0104", "WhatsApp Rentals: +52 55 2964 0104")}
                className="group w-full h-12 sm:h-14 md:h-[60px] px-3.5 sm:px-6 rounded-full bg-[#111827] hover:bg-black text-white border border-neutral-800 font-bold text-sm sm:text-base tracking-wide transition-all duration-200 shadow-[0_6px_22px_rgba(17,24,39,0.22)] hover:shadow-[0_10px_28px_rgba(17,24,39,0.34)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="flex items-center gap-2 sm:gap-2.5">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-capelton-green shrink-0" />
                  <span>{t("RENTA", "RENT")}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Immediate Commercial Pillars Strip (Right at the foot of the Hero) */}
      <div className="relative z-10 w-full bg-[#f8f9fa] border-t border-black/[0.06]">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5">
          <ul className="grid grid-cols-3 gap-2 sm:gap-6 items-center justify-items-center">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li
                  key={pillar.label}
                  className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-center sm:text-left"
                >
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-capelton-green/10 text-capelton-green flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] sm:text-sm font-semibold text-[#1d1d1f] leading-tight">
                    {pillar.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
