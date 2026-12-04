"use client";

import React from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import HeroFlagshipShowcase from "@/components/HeroFlagshipShowcase";
import SciFiHeading from "@/components/SciFiHeading";
import MexicoMapLayer from "@/components/MexicoMapLayer";
import { CONTACT_INFO } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function Hero() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const hero = data.hero;

  const headlineLines = React.useMemo(() => {
    const raw = language === "en" ? hero.headlineEn : hero.headline;
    if (raw && raw.trim()) {
      if (raw.includes("\n")) {
        return raw.split("\n").map((l) => l.trim()).filter(Boolean);
      }
      if (language === "es" && raw.includes(" y ")) {
        const idx = raw.indexOf(" y ");
        return [raw.slice(0, idx).trim(), raw.slice(idx + 1).trim()];
      }
      if (language === "en" && raw.toLowerCase().includes(" and ")) {
        const idx = raw.toLowerCase().indexOf(" and ");
        return [raw.slice(0, idx).trim(), raw.slice(idx + 1).trim()];
      }
      return [raw.trim()];
    }
    return language === "en"
      ? ["Mobile Offices", "and tailored modular spaces."]
      : ["Oficinas móviles", "y espacios modulares a la medida."];
  }, [hero.headline, hero.headlineEn, language]);

  // Defer heavy background SVG map until client idle to keep initial DOM lean (<600 nodes)
  const [showLogisticsMap, setShowLogisticsMap] = React.useState(false);
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const handle =
        typeof requestIdleCallback === "function"
          ? requestIdleCallback(() => setShowLogisticsMap(true), { timeout: 3500 })
          : setTimeout(() => setShowLogisticsMap(true), 3500);
      return () => {
        if (typeof cancelIdleCallback === "function" && typeof handle === "number") {
          cancelIdleCallback(handle);
        } else {
          clearTimeout(handle as any);
        }
      };
    }
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-start text-center px-3 sm:px-6 lg:px-8 pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-3 sm:pb-6 bg-white overflow-hidden w-full max-w-full">
      {/* Full-width Ambient Breathing Atmosphere in Capelton Green */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none w-full max-w-full [contain:paint_layout]">
        {/* Panoramic horizon ambient glow in Capelton Green */}
        <div className="absolute top-0 inset-x-0 w-full h-[600px] sm:h-[820px] bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,rgba(0,177,64,0.13),rgba(0,177,64,0.03)_65%,transparent_100%)] blur-[100px] sm:blur-[130px] opacity-80" />
        {/* West lateral accent glow (Noroeste & Pacífico) */}
        <div className="absolute top-1/4 -left-28 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-gradient-to-br from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[100px] sm:blur-[140px]" />
        {/* East lateral accent glow (Sureste & Golfo) */}
        <div className="absolute top-1/3 -right-28 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gradient-to-bl from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[100px] sm:blur-[150px]" />
      </div>

      {/* Full-Width Subtle Transparent Delivery Routes & Mexico Logistics Map Overlay */}
      {showLogisticsMap && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35 sm:opacity-45 select-none transition-opacity duration-700 w-full max-w-full">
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

          {/* Technical Coordinate Grid (Delicate latitude / longitude lines spanning full width) */}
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

          {/* Authentic Map & Territory of Mexico (Subtle, elegant state borders and territory fill) */}
          {/* Synchronized 1:1 with logistics nodes and delivery arcs */}
          <MexicoMapLayer transform="translate(140, 20) scale(1.30)" />

          {/* Delivery Route Arcs from Central Manufacturing Plant (Toluca/CDMX Hub: x=907.0, y=615.4) */}
          {/* All routes are geometrically computed to connect Hub directly to each city spot on the map */}
          {/* 1. Hub -> Tijuana / Baja California (rx=88, ry=38 -> x=254.4, y=69.4) */}
          <path
            d="M 907.0 615.4 Q 520 240 254.4 69.4"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          {/* 2. Hub -> Hermosillo / Sonora Minería (rx=236, ry=154 -> x=446.8, y=220.2) */}
          <path
            d="M 907.0 615.4 Q 610 340 446.8 220.2"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          {/* 3. Hub -> Ciudad Juárez / Frontera Norte (rx=342, ry=64 -> x=584.6, y=103.2) */}
          <path
            d="M 907.0 615.4 Q 690 280 584.6 103.2"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          {/* 4. Hub -> Chihuahua Industrial (rx=382, ry=168 -> x=636.6, y=238.4) */}
          <path
            d="M 907.0 615.4 Q 730 380 636.6 238.4"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          {/* 5. Hub -> Monterrey / Polo Industrial Noreste (rx=574, ry=260 -> x=886.2, y=358.0) */}
          <path
            d="M 907.0 615.4 Q 910 470 886.2 358.0"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          {/* 6. Hub -> Matamoros / Reynosa (rx=616, ry=254 -> x=940.8, y=350.2) */}
          <path
            d="M 907.0 615.4 Q 940 470 940.8 350.2"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.25"
            strokeDasharray="3 5"
          />
          {/* 7. Hub -> Guadalajara / Corredor Occidente (rx=476, ry=412 -> x=758.8, y=555.6) */}
          <path
            d="M 907.0 615.4 Q 825 615 758.8 555.6"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          {/* 8. Hub -> Bajío / Querétaro (rx=578, ry=408 -> x=891.4, y=550.4) */}
          <path
            d="M 907.0 615.4 Q 905 585 891.4 550.4"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.5"
            strokeDasharray="3 5"
          />
          {/* 9. Hub -> Tampico / Altamira Puerto (rx=630, ry=364 -> x=959.0, y=493.2) */}
          <path
            d="M 907.0 615.4 Q 950 560 959.0 493.2"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.25"
            strokeDasharray="3 5"
          />
          {/* 10. Hub -> Veracruz Puerto Industrial (rx=668, ry=456 -> x=1008.4, y=612.8) */}
          <path
            d="M 907.0 615.4 Q 960 600 1008.4 612.8"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.5"
            strokeDasharray="3 5"
          />
          {/* 11. Hub -> Coatzacoalcos / Corredor Interoceánico (rx=742, ry=494 -> x=1104.6, y=662.2) */}
          <path
            d="M 907.0 615.4 Q 1000 650 1104.6 662.2"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          {/* 12. Hub -> Villahermosa / Dos Bocas (rx=768, ry=488 -> x=1138.4, y=654.4) */}
          <path
            d="M 907.0 615.4 Q 1020 630 1138.4 654.4"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          {/* 13. Hub -> Chiapas / Presa Peñitas CFE (rx=778, ry=518 -> x=1151.4, y=693.4) */}
          <path
            d="M 907.0 615.4 Q 1030 680 1151.4 693.4"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          {/* 14. Hub -> Mérida / Península (rx=874, ry=408 -> x=1276.2, y=550.4) */}
          <path
            d="M 907.0 615.4 Q 1080 530 1276.2 550.4"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          {/* 15. Hub -> Cancún / Corredor Tren Maya (rx=948, ry=400 -> x=1372.4, y=540.0) */}
          <path
            d="M 907.0 615.4 Q 1120 510 1372.4 540.0"
            stroke="url(#fullRouteGradient)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />

          {/* Inter-regional Hub Logistics Cross-links */}
          <path
            d="M 886.2 358.0 Q 740 210 584.6 103.2"
            stroke="#00b140"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <path
            d="M 886.2 358.0 Q 810 460 758.8 555.6"
            stroke="#00b140"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <path
            d="M 1008.4 612.8 Q 1140 540 1276.2 550.4"
            stroke="#00b140"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <path
            d="M 1276.2 550.4 Q 1324 535 1372.4 540.0"
            stroke="#00b140"
            strokeOpacity="0.3"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />

          {/* Central Hub Radar Wave & Nodes (Planta Matriz Toluca / CDMX / AIFA: x=907.0, y=615.4) */}
          <circle cx="907.0" cy="615.4" r="48" fill="url(#hubRadarGlow)" />
          <circle cx="907.0" cy="615.4" r="28" stroke="#00b140" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="907.0" cy="615.4" r="14" fill="url(#nodeGlow)" />
          <circle cx="907.0" cy="615.4" r="4.5" fill="#00b140" />
          <circle cx="907.0" cy="615.4" r="2" fill="#ffffff" />

          {/* Key Geographic & Industrial Destination Nodes - Strictly Aligned to Territory Map */}
          {/* 1. Tijuana / Noroeste (Baja California) */}
          <circle cx="254.4" cy="69.4" r="4" fill="#00b140" />
          <text x="254.4" y="55" textAnchor="middle" fill="#1d1d1f" fontSize="10" fontWeight="600" opacity="0.65">
            Tijuana
          </text>
          <text x="254.4" y="43" textAnchor="middle" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.5">
            32°N 117°W
          </text>

          {/* 2. Hermosillo / Sonora Minero */}
          <circle cx="446.8" cy="220.2" r="3.5" fill="#00b140" />
          <text x="446.8" y="206" textAnchor="middle" fill="#1d1d1f" fontSize="9" fontWeight="600" opacity="0.65">
            {t("Sonora • Minería", "Sonora • Mining")}
          </text>

          {/* 3. Cd. Juárez / Frontera Norte (Chihuahua) */}
          <circle cx="584.6" cy="103.2" r="3.5" fill="#00b140" />
          <text x="584.6" y="89" textAnchor="middle" fill="#1d1d1f" fontSize="9" fontWeight="600" opacity="0.65">
            Cd. Juárez
          </text>

          {/* 4. Chihuahua Industrial */}
          <circle cx="636.6" cy="238.4" r="3" fill="#00b140" />
          <text x="636.6" y="256" textAnchor="middle" fill="#86868b" fontSize="9" fontWeight="500" opacity="0.6">
            Chihuahua
          </text>

          {/* 5. Monterrey / Polo Industrial Noreste (Nuevo León) */}
          <circle cx="886.2" cy="358.0" r="4" fill="#00b140" />
          <circle cx="886.2" cy="358.0" r="10" stroke="#00b140" strokeOpacity="0.3" strokeWidth="1" />
          <text x="902" y="354" textAnchor="start" fill="#1d1d1f" fontSize="10" fontWeight="700" opacity="0.8">
            Monterrey
          </text>
          <text x="902" y="366" textAnchor="start" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.6">
            {t("Polo Industrial", "Industrial Hub")}
          </text>

          {/* 6. Guadalajara / Corredor Occidente (Jalisco) */}
          <circle cx="758.8" cy="555.6" r="3.5" fill="#00b140" />
          <text x="742" y="560" textAnchor="end" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">
            Guadalajara
          </text>

          {/* 7. Bajío / Querétaro */}
          <circle cx="891.4" cy="550.4" r="3.5" fill="#00b140" />
          <text x="876" y="546" textAnchor="end" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">
            {t("Bajío", "Bajío Hub")}
          </text>

          {/* 8. Tampico / Altamira Puerto (Tamaulipas) */}
          <circle cx="959.0" cy="493.2" r="3" fill="#00b140" />
          <text x="974" y="498" textAnchor="start" fill="#86868b" fontSize="8.5" fontWeight="500" opacity="0.55">
            Altamira
          </text>

          {/* 9. Veracruz Puerto Industrial */}
          <circle cx="1008.4" cy="612.8" r="3.5" fill="#00b140" />
          <text x="1024" y="618" textAnchor="start" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">
            Veracruz
          </text>

          {/* 10. Chiapas / Presa Peñitas CFE */}
          <circle cx="1151.4" cy="693.4" r="3.5" fill="#00b140" />
          <text x="1166" y="698" textAnchor="start" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">
            CFE Peñitas
          </text>

          {/* 11. Villahermosa / Dos Bocas (Tabasco) */}
          <circle cx="1138.4" cy="654.4" r="3" fill="#00b140" />
          <text x="1154" y="658" textAnchor="start" fill="#86868b" fontSize="8.5" fontWeight="500" opacity="0.55">
            Dos Bocas
          </text>

          {/* 12. Mérida / Península (Yucatán) */}
          <circle cx="1276.2" cy="550.4" r="3.5" fill="#00b140" />
          <text x="1276.2" y="536" textAnchor="middle" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.65">
            Mérida
          </text>

          {/* 13. Cancún / Tren Maya (Quintana Roo) */}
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

      {/* Top Header Group */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col items-center">
        {/* Overline Badge */}
        <div className="mb-2.5 sm:mb-4 inline-flex items-center justify-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 rounded-full bg-white/95 border border-capelton-green/30 backdrop-blur-md shadow-xs max-w-[94vw] sm:max-w-none">
          <span className="w-1.5 h-1.5 rounded-full bg-capelton-green inline-block shrink-0" />
          <span className="text-[9.5px] sm:text-xs font-mono font-semibold tracking-[0.14em] sm:tracking-[0.22em] text-capelton-green uppercase text-center leading-normal">
            {language === "en" ? hero.overlineEn : hero.overline}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-capelton-green/70 inline-block shrink-0" />
        </div>

        {/* Main Headline: Animated Sci-Fi Decrypting HUD Atmosphere */}
        <SciFiHeading
          as="h1"
          lines={headlineLines}
          className="text-2xl sm:text-4xl md:text-[2.85rem] lg:text-[4.15rem] xl:text-[4.5rem] font-bold tracking-tight text-[#1d1d1f] leading-[1.1] sm:leading-[1.08] mb-2 sm:mb-3 max-w-6xl"
          showLaser={true}
          showHudTag={false}
          delay={100}
          duration={900}
        />

        {/* Breathable, confident subtitle */}
        <p className="text-xs sm:text-base md:text-lg text-[#6e6e73] max-w-2xl font-normal leading-relaxed mb-1 sm:mb-2 px-3 sm:px-0 text-center">
          {language === "en" ? hero.subtitleEn : hero.subtitle}
        </p>
      </div>

      {/* Monumental Flagship Render at 2X Scale: Directly after hero text */}
      <HeroFlagshipShowcase />

      {/* Action buttons: Compact, side-by-side on all viewports, right below the render */}
      <div className="relative z-10 flex flex-row items-center justify-center gap-2.5 sm:gap-4 mt-1 sm:mt-2 mb-2 sm:mb-4 px-4 select-none">
        {/* CTA 1: Solicitar cotización */}
        <a
          href={hero.ctaPrimaryLink || CONTACT_INFO.ventas.waLink}
          target={(hero.ctaPrimaryLink || CONTACT_INFO.ventas.waLink).startsWith("http") ? "_blank" : undefined}
          rel={(hero.ctaPrimaryLink || CONTACT_INFO.ventas.waLink).startsWith("http") ? "noopener noreferrer" : undefined}
          onClick={() => trackWhatsAppClick("ventas", "hero_cta_cotizacion")}
          title={t("WhatsApp Ventas: 55 2964 0104", "WhatsApp Sales: +52 55 2964 0104")}
          className="h-[38px] sm:h-[42px] md:h-11 px-4 sm:px-5 md:px-6 rounded-full text-xs sm:text-sm font-semibold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all duration-300 shadow-[0_3px_14px_rgba(0,177,64,0.3)] hover:shadow-[0_5px_20px_rgba(0,177,64,0.45)] flex items-center justify-center gap-1.5 sm:gap-2 group cursor-pointer shrink-0"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
          <span>{(language === "en" ? hero.ctaPrimaryTextEn : hero.ctaPrimaryText) || (language === "en" ? "Request a Quote" : "Solicitar cotización")}</span>
        </a>

        {/* CTA 2: Explorar productos */}
        <a
          href={hero.ctaSecondaryLink || "#catalogo"}
          className="h-[38px] sm:h-[42px] md:h-11 px-4 sm:px-5 md:px-6 rounded-full text-xs sm:text-sm font-semibold text-black bg-white hover:bg-black hover:text-white border border-black/15 transition-all duration-300 shadow-2xs hover:shadow flex items-center justify-center gap-1.5 sm:gap-2 group cursor-pointer shrink-0"
        >
          <span>{(language === "en" ? hero.ctaSecondaryTextEn : hero.ctaSecondaryText) || (language === "en" ? "Explore Products" : "Explorar productos")}</span>
        </a>
      </div>
    </section>
  );
}
