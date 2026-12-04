"use client";

import React from "react";
import { ArrowRight, FileText } from "lucide-react";
import USMapLayer from "@/components/us/USMapLayer";

export default function HeroUS() {
  // Defer heavy background SVG map until client idle to keep initial DOM lean (<600 nodes)
  const [showLogisticsMap, setShowLogisticsMap] = React.useState(false);
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const handle =
        typeof requestIdleCallback === "function"
          ? requestIdleCallback(() => setShowLogisticsMap(true), { timeout: 1500 })
          : setTimeout(() => setShowLogisticsMap(true), 1500);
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
    <section className="relative flex flex-col items-center justify-start text-center px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 md:pt-36 pb-14 sm:pb-20 bg-white overflow-hidden w-full max-w-full">
      {/* Full-width Ambient Breathing Atmosphere in Capelton Green */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none w-full max-w-full [contain:paint_layout]">
        {/* Panoramic horizon ambient glow in Capelton Green */}
        <div className="absolute top-0 inset-x-0 w-full h-[600px] sm:h-[820px] bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,rgba(0,177,64,0.13),rgba(0,177,64,0.03)_65%,transparent_100%)] blur-[100px] sm:blur-[130px] opacity-80" />
        {/* West lateral accent glow (Pacific & West Coast) */}
        <div className="absolute top-1/4 -left-28 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-gradient-to-br from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[100px] sm:blur-[140px]" />
        {/* East lateral accent glow (Atlantic & East Coast) */}
        <div className="absolute top-1/3 -right-28 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gradient-to-bl from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[100px] sm:blur-[150px]" />
      </div>

      {/* Full-Width Subtle Transparent Delivery Routes & United States Logistics Map Overlay */}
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
              <linearGradient id="usRouteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00b140" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#00b140" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1d1d1f" stopOpacity="0.15" />
              </linearGradient>
              <radialGradient id="usHubRadarGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00b140" stopOpacity="0.4" />
                <stop offset="60%" stopColor="#00b140" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#00b140" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="usNodeGlow" cx="50%" cy="50%" r="50%">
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

            {/* Authentic Map & Territory of the United States */}
            <USMapLayer transform="translate(220, 35) scale(1.25)" />

            {/* Delivery Route Arcs from Direct Manufacturing & Dispatch Hub (x=730.0, y=685.0) */}
            {/* 1. Hub -> Dallas-Fort Worth (Central Distribution Hub) */}
            <path
              d="M 730 685 Q 735 600 763.8 541.3"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            {/* 2. Hub -> Houston (Energy & Petrochem Corridor) */}
            <path
              d="M 730 685 Q 770 680 801.3 637.5"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            {/* 3. Hub -> Phoenix (Southwest Infrastructure) */}
            <path
              d="M 730 685 Q 560 620 451.3 503.8"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.35"
              strokeDasharray="4 6"
            />
            {/* 4. Hub -> Los Angeles / Long Beach (Pacific Ports Hub) */}
            <path
              d="M 730 685 Q 490 620 326.3 466.3"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.35"
              strokeDasharray="4 6"
            />
            {/* 5. Hub -> Denver (Rocky Mountain Corridor) */}
            <path
              d="M 730 685 Q 670 510 630.0 370.0"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.35"
              strokeDasharray="4 6"
            />
            {/* 6. Hub -> Chicago (Midwest Industrial Gateway) */}
            <path
              d="M 730 685 Q 860 480 976.3 305.0"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            {/* 7. Hub -> Atlanta (Southeast Commercial Hub) */}
            <path
              d="M 730 685 Q 920 630 1102.5 532.5"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.35"
              strokeDasharray="4 6"
            />
            {/* 8. Hub -> Charlotte (Mid-Atlantic Logistics) */}
            <path
              d="M 730 685 Q 950 570 1163.8 466.3"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.25"
              strokeDasharray="4 6"
            />
            {/* 9. Hub -> Philadelphia / Northeast Corridor */}
            <path
              d="M 730 685 Q 1020 500 1242.5 315.0"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.25"
              strokeDasharray="4 6"
            />
            {/* 10. Hub -> Salt Lake City (Intermountain Corridor) */}
            <path
              d="M 730 685 Q 580 470 492.5 307.5"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.25"
              strokeDasharray="4 6"
            />
            {/* 11. Hub -> Seattle (Pacific Northwest Corridor) */}
            <path
              d="M 730 685 Q 480 340 347.5 78.8"
              stroke="url(#usRouteGradient)"
              strokeWidth="1.25"
              strokeDasharray="4 6"
            />

            {/* Inter-Regional Domestic Logistics Cross-Links */}
            <path
              d="M 763.8 541.3 Q 860 410 976.3 305.0"
              stroke="#00b140"
              strokeOpacity="0.25"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            <path
              d="M 976.3 305.0 Q 1100 290 1242.5 315.0"
              stroke="#00b140"
              strokeOpacity="0.2"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
            <path
              d="M 1102.5 532.5 Q 1130 500 1163.8 466.3"
              stroke="#00b140"
              strokeOpacity="0.25"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            <path
              d="M 326.3 466.3 Q 320 270 347.5 78.8"
              stroke="#00b140"
              strokeOpacity="0.2"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
            <path
              d="M 451.3 503.8 Q 590 530 763.8 541.3"
              stroke="#00b140"
              strokeOpacity="0.2"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
            <path
              d="M 492.5 307.5 Q 560 330 630.0 370.0"
              stroke="#00b140"
              strokeOpacity="0.2"
              strokeWidth="1"
              strokeDasharray="3 6"
            />

            {/* Central Manufacturing & Dispatch Hub Radar Wave & Nodes (x=730, y=685) */}
            <circle cx="730" cy="685" r="48" fill="url(#usHubRadarGlow)" />
            <circle
              cx="730"
              cy="685"
              r="28"
              stroke="#00b140"
              strokeOpacity="0.3"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle cx="730" cy="685" r="14" fill="url(#usNodeGlow)" />
            <circle cx="730" cy="685" r="4.5" fill="#00b140" />
            <circle cx="730" cy="685" r="2" fill="#ffffff" />
            <text
              x="730"
              y="722"
              textAnchor="middle"
              fill="#1d1d1f"
              fontSize="10"
              fontWeight="700"
              opacity="0.8"
            >
              Direct Dispatch Gateway
            </text>
            <text
              x="730"
              y="734"
              textAnchor="middle"
              fill="#86868b"
              fontSize="8.5"
              fontWeight="500"
              opacity="0.6"
            >
              Factory-Direct · South Texas Corridor
            </text>

            {/* Key US Destination Nodes & Metro Labels */}
            {/* Dallas-Fort Worth */}
            <circle cx="763.8" cy="541.3" r="4" fill="#00b140" />
            <circle cx="763.8" cy="541.3" r="10" stroke="#00b140" strokeOpacity="0.3" strokeWidth="1" />
            <text x="778" y="538" textAnchor="start" fill="#1d1d1f" fontSize="10" fontWeight="700" opacity="0.8">
              Dallas-Fort Worth
            </text>
            <text x="778" y="550" textAnchor="start" fill="#86868b" fontSize="8.5" fontWeight="500" opacity="0.6">
              Central Distribution Hub
            </text>

            {/* Houston */}
            <circle cx="801.3" cy="637.5" r="3.5" fill="#00b140" />
            <text x="816" y="635" textAnchor="start" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.75">
              Houston
            </text>
            <text x="816" y="647" textAnchor="start" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.6">
              Energy & Petrochem
            </text>

            {/* Phoenix */}
            <circle cx="451.3" cy="503.8" r="3.5" fill="#00b140" />
            <text x="436" y="500" textAnchor="end" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.75">
              Phoenix
            </text>
            <text x="436" y="512" textAnchor="end" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.6">
              Southwest Infrastructure
            </text>

            {/* Los Angeles */}
            <circle cx="326.3" cy="466.3" r="4" fill="#00b140" />
            <circle cx="326.3" cy="466.3" r="10" stroke="#00b140" strokeOpacity="0.3" strokeWidth="1" />
            <text x="310" y="462" textAnchor="end" fill="#1d1d1f" fontSize="10" fontWeight="700" opacity="0.8">
              Los Angeles
            </text>
            <text x="310" y="474" textAnchor="end" fill="#86868b" fontSize="8.5" fontWeight="500" opacity="0.6">
              Pacific Ports Hub
            </text>

            {/* Denver */}
            <circle cx="630.0" cy="370.0" r="3.5" fill="#00b140" />
            <text x="630" y="355" textAnchor="middle" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.75">
              Denver
            </text>
            <text x="630" y="343" textAnchor="middle" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.6">
              Rocky Mountain Hub
            </text>

            {/* Salt Lake City */}
            <circle cx="492.5" cy="307.5" r="3.5" fill="#00b140" />
            <text x="478" y="304" textAnchor="end" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.7">
              Salt Lake City
            </text>
            <text x="478" y="316" textAnchor="end" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.55">
              Intermountain Corridor
            </text>

            {/* Chicago */}
            <circle cx="976.3" cy="305.0" r="4" fill="#00b140" />
            <circle cx="976.3" cy="305.0" r="10" stroke="#00b140" strokeOpacity="0.3" strokeWidth="1" />
            <text x="992" y="301" textAnchor="start" fill="#1d1d1f" fontSize="10" fontWeight="700" opacity="0.8">
              Chicago
            </text>
            <text x="992" y="313" textAnchor="start" fill="#86868b" fontSize="8.5" fontWeight="500" opacity="0.6">
              Midwest Industrial Gateway
            </text>

            {/* Atlanta */}
            <circle cx="1102.5" cy="532.5" r="4" fill="#00b140" />
            <circle cx="1102.5" cy="532.5" r="10" stroke="#00b140" strokeOpacity="0.3" strokeWidth="1" />
            <text x="1118" y="528" textAnchor="start" fill="#1d1d1f" fontSize="10" fontWeight="700" opacity="0.8">
              Atlanta
            </text>
            <text x="1118" y="540" textAnchor="start" fill="#86868b" fontSize="8.5" fontWeight="500" opacity="0.6">
              Southeast Hub
            </text>

            {/* Charlotte */}
            <circle cx="1163.8" cy="466.3" r="3" fill="#00b140" />
            <text x="1178" y="470" textAnchor="start" fill="#1d1d1f" fontSize="9" fontWeight="600" opacity="0.7">
              Charlotte
            </text>

            {/* Philadelphia / Northeast */}
            <circle cx="1242.5" cy="315.0" r="3.5" fill="#00b140" />
            <text x="1258" y="312" textAnchor="start" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.75">
              Philadelphia
            </text>
            <text x="1258" y="324" textAnchor="start" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.6">
              Northeast Corridor
            </text>

            {/* Seattle */}
            <circle cx="347.5" cy="78.8" r="3.5" fill="#00b140" />
            <text x="347.5" y="65" textAnchor="middle" fill="#1d1d1f" fontSize="9.5" fontWeight="600" opacity="0.75">
              Seattle
            </text>
            <text x="347.5" y="53" textAnchor="middle" fill="#86868b" fontSize="8" fontWeight="500" opacity="0.6">
              Pacific Northwest
            </text>
          </svg>
        </div>
      )}

      {/* Top Header Information & Overline */}
      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center">
        {/* Minimal Category Pill */}
        <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-capelton-green/[0.08] border border-capelton-green/20 text-capelton-green text-xs font-semibold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
          <span>Mobile Workspaces Built for Real Operations</span>
        </div>

        {/* Main Clean B2B Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1] mb-4 max-w-4xl">
          Mobile Offices &amp; Modular Spaces <br className="hidden sm:inline" />
          Built for Your Operation.
        </h1>

        {/* Crisp B2B Value Proposition */}
        <p className="text-sm sm:text-base md:text-lg text-neutral-600 max-w-2xl font-normal leading-relaxed mb-6">
          We build mobile workspaces around the way you work.
        </p>
      </div>

      {/* Flagship 3D Render with Priority LCP */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-2 sm:px-4 my-2 select-none flex flex-col items-center">
        <div className="relative w-full h-[200px] sm:h-[280px] md:h-[340px] flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            <picture className="relative block w-full h-full">
              <source
                media="(max-width: 768px)"
                srcSet="/images/models/cm8m-thumb.webp"
                type="image/webp"
              />
              <source
                media="(min-width: 769px)"
                srcSet="/images/models/cm8m.webp?v=2027"
                type="image/webp"
              />
              <img
                src="/images/models/cm8m.webp?v=2027"
                alt="Capelton 8×28 ft Mobile Office"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-contain filter drop-shadow-[0_16px_32px_rgba(0,0,0,0.08)]"
              />
            </picture>
          </div>
        </div>
        <p className="text-[11px] text-neutral-400 mt-2 font-mono">
          8×28 ft Mobile Office · Turnkey Commercial Build · Texas Operations
        </p>
      </div>

      {/* Primary Action Buttons: Explore Products & Request a Quote */}
      <div className="relative z-10 flex flex-row items-center justify-center gap-3 sm:gap-4 mt-6 mb-8 px-4 w-full sm:w-auto">
        {/* Explore Products CTA */}
        <a
          href="/products"
          className="h-11 sm:h-12 px-6 sm:px-7 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-neutral-800 transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <span>Explore Products</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </a>

        {/* Request a Quote CTA */}
        <a
          href="/contact"
          className="h-11 sm:h-12 px-6 sm:px-7 rounded-full text-xs sm:text-sm font-bold text-neutral-800 bg-white hover:bg-neutral-50 transition-all border border-neutral-300 shadow-2xs flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5 text-capelton-green shrink-0" />
          <span className="whitespace-nowrap">Request a Quote</span>
        </a>
      </div>
    </section>
  );
}
