"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";

export default function HeroFlagshipShowcase() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const hero = data.hero;

  const rawSrc = hero.flagshipImage || "/images/models/cm10m-720w.webp";
  const imgSrc = rawSrc.replace(/\.png(\?.*)?$/, ".webp$1");

  return (
    <div className="relative z-10 w-full max-w-[1520px] mx-auto px-2 sm:px-4 lg:px-6 mt-0 mb-0 select-none flex flex-col items-center">
      {/* Monumental Double-Size Floating Stage */}
      <div className="relative w-full h-[190px] sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[380px] flex items-center justify-center">
        {/* Hardware-Accelerated CSS Compositor Float (Zero JS runtime, Zero TBT) */}
        <div className="relative w-full h-full flex items-center justify-center animate-hero-float">
          <div className="relative w-full h-full max-w-[1440px] flex items-center justify-center">
            <picture className="relative block w-full h-full [transform:translateZ(0)]">
              <source
                media="(max-width: 768px)"
                srcSet="/images/models/cm10m-mobile.webp"
                type="image/webp"
              />
              <source
                media="(min-width: 769px)"
                srcSet={imgSrc}
                type="image/webp"
              />
              <img
                src={imgSrc}
                alt="Capelton CM-10M Flagship"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                width={1440}
                height={720}
                style={{ transform: "translateZ(0)", willChange: "transform" }}
                className="w-full h-full object-contain filter drop-shadow-[0_22px_38px_rgba(0,0,0,0.08)]"
              />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
}
