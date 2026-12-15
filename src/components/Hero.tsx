"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import MexicoMapLayer from "@/components/MexicoMapLayer";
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
  // Defer background SVG map until client idle to keep initial SSR DOM lean
  const [showLogisticsMap, setShowLogisticsMap] = useState(false);

  const ventaWaUrl = getCommercialWhatsAppUrl("venta", language);
  const rentaWaUrl = getCommercialWhatsAppUrl("renta", language);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handle =
      typeof requestIdleCallback === "function"
        ? requestIdleCallback(() => setShowLogisticsMap(true), { timeout: 1500 })
        : setTimeout(() => setShowLogisticsMap(true), 400);
    return () => {
      if (typeof cancelIdleCallback === "function" && typeof handle === "number") {
        cancelIdleCallback(handle);
      } else {
        clearTimeout(handle as unknown as ReturnType<typeof setTimeout>);
      }
    };
  }, []);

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
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] overflow-hidden bg-gradient-to-b from-[#f3f3f6] via-[#f8f9fa] to-white text-[#1d1d1f] flex flex-col items-center justify-center pt-[124px] sm:pt-[136px] lg:pt-[144px] pb-[148px] sm:pb-20 lg:pb-12"
    >
      {/* Subtle Architectural Studio Halo & Ambient Green Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none [contain:paint_layout]"
      >
        <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-[1120px] h-[360px] sm:h-[480px] rounded-full bg-[radial-gradient(ellipse_62%_48%_at_50%_50%,rgba(0,177,64,0.08),transparent_74%)] blur-[72px]" />
        <div className="absolute top-1/4 -left-28 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-gradient-to-br from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[100px] sm:blur-[140px]" />
        <div className="absolute top-1/3 -right-28 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gradient-to-bl from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[100px] sm:blur-[150px]" />
      </div>

      {/* Full-Width Subtle Transparent Delivery Routes & Mexico Territory Map Overlay */}
      {showLogisticsMap && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none overflow-hidden opacity-45 sm:opacity-55 select-none transition-opacity duration-700 w-full max-w-full"
        >
          <svg
            viewBox="0 0 1600 800"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="fullRouteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00b140" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#00b140" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1d1d1f" stopOpacity="0.15" />
              </linearGradient>
              <radialGradient id="hubRadarGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00b140" stopOpacity="0.4" />
                <stop offset="60%" stopColor="#00b140" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#00b140" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00b140" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#00b140" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Technical Coordinate Grid */}
            <g stroke="#1d1d1f" strokeOpacity="0.04" strokeWidth="0.8" strokeDasharray="3 6">
              <line x1="0" y1="200" x2="1600" y2="200" />
              <line x1="0" y1="400" x2="1600" y2="400" />
              <line x1="0" y1="600" x2="1600" y2="600" />
              <line x1="250" y1="0" x2="250" y2="800" />
              <line x1="550" y1="0" x2="550" y2="800" />
              <line x1="830" y1="0" x2="830" y2="800" />
              <line x1="1100" y1="0" x2="1100" y2="800" />
              <line x1="1380" y1="0" x2="1380" y2="800" />
            </g>

            {/* Authentic Map & Territory of Mexico */}
            <MexicoMapLayer transform="translate(140, 20) scale(1.30)" />

            {/* Delivery Route Arcs from Central Manufacturing Hub (Toluca/CDMX: x=907.0, y=615.4) */}
            <path d="M 907.0 615.4 Q 520 240 254.4 69.4" stroke="url(#fullRouteGradient)" strokeWidth="1.25" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 610 340 446.8 220.2" stroke="url(#fullRouteGradient)" strokeWidth="1.25" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 690 280 584.6 103.2" stroke="url(#fullRouteGradient)" strokeWidth="1.25" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 730 380 636.6 238.4" stroke="url(#fullRouteGradient)" strokeWidth="1.25" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 910 470 886.2 358.0" stroke="url(#fullRouteGradient)" strokeWidth="1.5" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 940 470 940.8 350.2" stroke="url(#fullRouteGradient)" strokeWidth="1.25" strokeDasharray="3 5" />
            <path d="M 907.0 615.4 Q 825 615 758.8 555.6" stroke="url(#fullRouteGradient)" strokeWidth="1.5" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 905 585 891.4 550.4" stroke="url(#fullRouteGradient)" strokeWidth="1.5" strokeDasharray="3 5" />
            <path d="M 907.0 615.4 Q 950 560 959.0 493.2" stroke="url(#fullRouteGradient)" strokeWidth="1.25" strokeDasharray="3 5" />
            <path d="M 907.0 615.4 Q 960 600 1008.4 612.8" stroke="url(#fullRouteGradient)" strokeWidth="1.5" strokeDasharray="3 5" />
            <path d="M 907.0 615.4 Q 1000 650 1104.6 662.2" stroke="url(#fullRouteGradient)" strokeWidth="1.25" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 1020 630 1138.4 654.4" stroke="url(#fullRouteGradient)" strokeWidth="1.25" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 1030 680 1151.4 693.4" stroke="url(#fullRouteGradient)" strokeWidth="1.5" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 1080 530 1276.2 550.4" stroke="url(#fullRouteGradient)" strokeWidth="1.5" strokeDasharray="4 6" />
            <path d="M 907.0 615.4 Q 1120 510 1372.4 540.0" stroke="url(#fullRouteGradient)" strokeWidth="1.5" strokeDasharray="4 6" />

            {/* Inter-regional Hub Logistics Cross-links */}
            <path d="M 886.2 358.0 Q 740 210 584.6 103.2" stroke="#00b140" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 6" />
            <path d="M 886.2 358.0 Q 810 460 758.8 555.6" stroke="#00b140" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 6" />
            <path d="M 1008.4 612.8 Q 1140 540 1276.2 550.4" stroke="#00b140" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 6" />
            <path d="M 1276.2 550.4 Q 1324 535 1372.4 540.0" stroke="#00b140" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 5" />

            {/* Central Hub Radar Wave & Nodes (Toluca / CDMX / AIFA) */}
            <circle cx="907.0" cy="615.4" r="48" fill="url(#hubRadarGlow)" />
            <circle cx="907.0" cy="615.4" r="28" stroke="#00b140" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="907.0" cy="615.4" r="14" fill="url(#nodeGlow)" />
            <circle cx="907.0" cy="615.4" r="4.5" fill="#00b140" />
            <circle cx="907.0" cy="615.4" r="2" fill="#ffffff" />

            {/* Destination City Nodes */}
            <circle cx="254.4" cy="69.4" r="4" fill="#00b140" />
            <text x="254.4" y="55" textAnchor="middle" fill="#1d1d1f" fontSize="10" fontWeight="600" opacity="0.65">Tijuana</text>
            <text x="254.4" y="43" textAnchor="middle" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.5">32°N 117°W</text>

            <circle cx="446.8" cy="220.2" r="3.5" fill="#00b140" />
            <text x="446.8" y="206" textAnchor="middle" fill="#1d1d1f" fontSize="9" fontWeight="600" opacity="0.65">
              {t("Sonora • Minería", "Sonora • Mining")}
            </text>

            <circle cx="584.6" cy="103.2" r="3.5" fill="#00b140" />
            <text x="584.6" y="89" textAnchor="middle" fill="#1d1d1f" fontSize="9" fontWeight="600" opacity="0.65">Cd. Juárez</text>

            <circle cx="636.6" cy="238.4" r="3" fill="#00b140" />
            <text x="636.6" y="256" textAnchor="middle" fill="#86868b" fontSize="9" fontWeight="500" opacity="0.6">Chihuahua</text>

            <circle cx="886.2" cy="358.0" r="4" fill="#00b140" />
            <circle cx="886.2" cy="358.0" r="10" stroke="#00b140" strokeOpacity="0.3" strokeWidth="1" />
            <text x="902" y="354" textAnchor="start" fill="#1d1d1f" fontSize="10" fontWeight="700" opacity="0.8">Monterrey</text>
            <text x="902" y="366" textAnchor="start" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.6">
              {t("Polo Industrial", "Industrial Hub")}
            </text>

            <circle cx="758.8" cy="555.6" r="3.5" fill="#00b140" />
            <text x="742" y="560" textAnchor="end" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">Guadalajara</text>

            <circle cx="891.4" cy="550.4" r="3.5" fill="#00b140" />
            <text x="876" y="546" textAnchor="end" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">
              {t("Bajío", "Bajío Hub")}
            </text>

            <circle cx="959.0" cy="493.2" r="3" fill="#00b140" />
            <text x="974" y="498" textAnchor="start" fill="#86868b" fontSize="8.5" fontWeight="500" opacity="0.55">Altamira</text>

            <circle cx="1008.4" cy="612.8" r="3.5" fill="#00b140" />
            <text x="1024" y="618" textAnchor="start" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">Veracruz</text>

            <circle cx="1151.4" cy="693.4" r="3.5" fill="#00b140" />
            <text x="1166" y="698" textAnchor="start" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">CFE Peñitas</text>

            <circle cx="1138.4" cy="654.4" r="3" fill="#00b140" />
            <text x="1154" y="658" textAnchor="start" fill="#86868b" fontSize="8.5" fontWeight="500" opacity="0.55">Dos Bocas</text>

            <circle cx="1276.2" cy="550.4" r="3.5" fill="#00b140" />
            <text x="1276.2" y="536" textAnchor="middle" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">Mérida</text>

            <circle cx="1372.4" cy="540.0" r="4" fill="#00b140" />
            <circle cx="1372.4" cy="540.0" r="10" stroke="#00b140" strokeOpacity="0.3" strokeWidth="1" />
            <text x="1372.4" y="526" textAnchor="middle" fill="#1d1d1f" fontSize="10" fontWeight="600" opacity="0.7">
              {t("Tren Maya", "Tren Maya Corridor")}
            </text>
            <text x="1372.4" y="564" textAnchor="middle" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.5">
              {t("Cancún / Riviera", "Cancún & Riviera")}
            </text>
          </svg>
        </div>
      )}

      {/* Seamless Bottom White Gradient Fade into Next Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[36%] sm:h-[40%] z-[5]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.45) 45%, rgba(255, 255, 255, 0.88) 78%, #ffffff 100%)",
        }}
      />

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
        <div className="relative w-full flex items-center justify-center pt-5 sm:pt-8 lg:pt-10">
          {/* Layer 0: Monumental Ghosted Brand Wordmark rising clearly above unit roofline */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-[28%] sm:top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center z-0"
          >
            <span
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(64, 88, 74, 0.56) 0%, rgba(96, 122, 108, 0.34) 64%, rgba(255, 255, 255, 0) 98%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
              className="block font-kanit font-bold uppercase whitespace-nowrap leading-[0.84] tracking-[-0.04em] text-[clamp(4.75rem,20.5vw,18.4rem)] scale-y-[1.28] sm:scale-y-[1.22] origin-center"
            >
              CAPELTON
            </span>
          </div>

          {/* Layer 20: Foreground CM-10M Studio Render with Subtle Auto-Loop Crossfade */}
          <div className="relative z-20 w-full max-w-[840px] h-[200px] sm:h-[265px] md:h-[300px] lg:h-[clamp(245px,34dvh,350px)] translate-y-4 sm:translate-y-6 flex items-center justify-center pointer-events-none select-none">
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
