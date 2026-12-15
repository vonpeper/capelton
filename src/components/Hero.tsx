"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCommercialWhatsAppUrl } from "@/lib/data";
import { sendGTMEvent } from "@/lib/gtm";

interface HeroRenderFrame {
  id: string;
  src: string;
  mobileSrc?: string;
  altEs: string;
  altEn: string;
}

const HERO_RENDER_FRAMES: HeroRenderFrame[] = [
  {
    id: "perspectiva",
    src: "/images/models/cm10m.webp",
    mobileSrc: "/images/models/cm10m-mobile.webp",
    altEs: "Oficina móvil CAPELTON CM-10M en perspectiva exterior",
    altEn: "CAPELTON CM-10M mobile office exterior perspective",
  },
  {
    id: "lateral",
    src: "/images/models/cm10m/elevacion_lateral_2027.webp",
    altEs: "Oficina móvil CAPELTON CM-10M en vista lateral",
    altEn: "CAPELTON CM-10M mobile office lateral elevation",
  },
  {
    id: "aire-acondicionado",
    src: "/images/models/cm10m/perspectiva_clima_2027.webp",
    altEs: "Oficina móvil CAPELTON CM-10M con unidad de aire acondicionado",
    altEn: "CAPELTON CM-10M mobile office with air conditioning unit",
  },
];

const LOOP_INTERVAL_MS = 4200;

export default function Hero() {
  const { t, language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const ventaWaUrl = getCommercialWhatsAppUrl("venta", language);
  const rentaWaUrl = getCommercialWhatsAppUrl("renta", language);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      setPrefersReducedMotion(mql.matches);
      if (mql.matches) setActiveIndex(0);
    };
    syncPreference();
    mql.addEventListener("change", syncPreference);
    return () => mql.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_RENDER_FRAMES.length);
    }, LOOP_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <section
      aria-label={t(
        "Presentación principal CAPELTON",
        "CAPELTON Hero Showcase"
      )}
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] overflow-hidden bg-gradient-to-b from-[#f3f3f6] via-[#f8f9fa] to-white text-[#1d1d1f] border-b border-black/[0.06] flex flex-col items-center justify-center pt-[124px] sm:pt-[136px] lg:pt-[144px] pb-[148px] sm:pb-20 lg:pb-12"
    >
      {/* Subtle Architectural Studio Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-[1120px] h-[360px] sm:h-[480px] rounded-full bg-[radial-gradient(ellipse_62%_48%_at_50%_50%,rgba(0,177,64,0.06),transparent_74%)] blur-[72px]" />
      </div>

      {/* Main Centered Column: Headline Above Render -> Render over Giant Backdrop -> CTAs Below Render */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 flex flex-col items-center justify-center gap-4 sm:gap-5 lg:gap-6">
        {/* Top Centered Copy: OFICINAS MÓVILES + y Espacios modulares a la medida */}
        <div className="relative z-30 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
          <h1 className="font-kanit font-bold uppercase tracking-[-0.02em] text-[#1d1d1f] leading-[1.0] text-[clamp(2rem,5vw,4.2rem)]">
            {t("OFICINAS MÓVILES", "MOBILE OFFICES")}
          </h1>

          <p className="font-kanit font-normal tracking-tight text-[#515154] text-base sm:text-xl lg:text-[25px] leading-snug mt-1.5">
            {t(
              "y Espacios modulares a la medida",
              "and Custom Modular Spaces"
            )}
          </p>
        </div>

        {/* Center Stage: Monumental CAPELTON Backdrop (z-0) + Auto-Looping Render (z-20) */}
        <div className="relative w-full flex items-center justify-center">
          {/* Layer 0: Monumental Ghosted Brand Wordmark fading into white */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0"
          >
            <span
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(72, 95, 82, 0.58) 0%, rgba(110, 136, 121, 0.28) 54%, rgba(255, 255, 255, 0) 95%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
              className="block font-kanit font-bold uppercase whitespace-nowrap leading-none tracking-[-0.03em] text-[clamp(4.4rem,17.8vw,16.2rem)]"
            >
              CAPELTON
            </span>
          </div>

          {/* Layer 20: Foreground CM-10M Studio Render with Subtle Auto-Loop Crossfade */}
          <div className="relative z-20 w-full max-w-[920px] h-[215px] sm:h-[295px] md:h-[335px] lg:h-[clamp(270px,38dvh,390px)] flex items-center justify-center pointer-events-none select-none">
            {HERO_RENDER_FRAMES.map((frame, idx) => {
              const isActive = activeIndex === idx;
              const isPrimary = idx === 0;
              const transitionStyle = prefersReducedMotion
                ? undefined
                : {
                    transform: isActive
                      ? "translate3d(0, 0, 0) scale(1)"
                      : "translate3d(0, 6px, 0) scale(0.985)",
                  };

              return (
                <div
                  key={frame.id}
                  aria-hidden={!isActive}
                  style={transitionStyle}
                  className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-1000 ease-in-out will-change-[opacity,transform] ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {isPrimary && frame.mobileSrc ? (
                    <picture className="relative block w-full h-full">
                      <source
                        media="(max-width: 768px)"
                        srcSet={frame.mobileSrc}
                        type="image/webp"
                      />
                      <source
                        media="(min-width: 769px)"
                        srcSet={frame.src}
                        type="image/webp"
                      />
                      <img
                        src={frame.src}
                        alt={language === "en" ? frame.altEn : frame.altEs}
                        width={1920}
                        height={1080}
                        fetchPriority="high"
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-contain scale-[1.12] sm:scale-[1.08] drop-shadow-[0_26px_42px_rgba(17,24,39,0.12)]"
                      />
                    </picture>
                  ) : (
                    <img
                      src={frame.src}
                      alt={language === "en" ? frame.altEn : frame.altEs}
                      width={1920}
                      height={1080}
                      fetchPriority="low"
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-contain scale-[1.12] sm:scale-[1.08] drop-shadow-[0_26px_42px_rgba(17,24,39,0.12)]"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Centered CTAs Below Render: VENTA & RENTA */}
        <div className="relative z-30 w-full max-w-[360px] sm:max-w-none flex items-center justify-center">
          <div
            data-hero-ctas="true"
            className="grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto select-none"
          >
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
              title={t(
                "WhatsApp Ventas: 55 2964 0104",
                "WhatsApp Sales: +52 55 2964 0104"
              )}
              className="group min-h-[48px] sm:h-[54px] px-5 sm:px-9 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white font-bold text-sm sm:text-base tracking-wide transition-all duration-200 shadow-[0_10px_28px_rgba(0,177,64,0.28)] hover:shadow-[0_14px_34px_rgba(0,177,64,0.42)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-capelton-green focus-visible:ring-offset-2"
            >
              <MessageCircle
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] fill-white shrink-0"
                aria-hidden="true"
              />
              <span>{t("VENTA", "BUY")}</span>
              <ArrowUpRight
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white/90 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 shrink-0"
                aria-hidden="true"
              />
            </a>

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
              title={t(
                "WhatsApp Rentas: 55 2964 0104",
                "WhatsApp Rentals: +52 55 2964 0104"
              )}
              className="group min-h-[48px] sm:h-[54px] px-5 sm:px-9 rounded-full bg-[#1d1d1f] hover:bg-black text-white border border-black/15 font-bold text-sm sm:text-base tracking-wide transition-all duration-200 shadow-[0_10px_28px_rgba(29,29,31,0.18)] hover:shadow-[0_14px_34px_rgba(29,29,31,0.3)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d1d1f] focus-visible:ring-offset-2"
            >
              <MessageCircle
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-capelton-green shrink-0"
                aria-hidden="true"
              />
              <span>{t("RENTA", "RENT")}</span>
              <ArrowUpRight
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white/80 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
