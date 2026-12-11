"use client";

import React from "react";
import { useCMSContent } from "@/context/CMSContext";

export default function HeroFlagshipShowcase() {
  const { data } = useCMSContent();
  const hero = data.hero;

  const rawSrc = hero.flagshipImage || "/images/models/cm10m-720w.webp?v=2027";
  const imgSrc = rawSrc.replace(/\.png(\?.*)?$/, ".webp$1");

  return (
    <div className="relative z-10 w-full mx-auto select-none flex flex-col items-center">
      {/* Monumental Flagship Stage with Explicit Dimensions (Zero CLS, High Priority LCP) */}
      <div className="relative w-full h-[168px] sm:h-[245px] md:h-[310px] lg:h-[365px] xl:h-[400px] flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center animate-hero-float">
          <div className="relative w-full h-full flex items-center justify-center">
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
                alt="Oficina móvil CAPELTON CM-10M"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                width={1440}
                height={720}
                style={{ transform: "translateZ(0)", willChange: "transform" }}
                className="w-full h-full object-contain filter drop-shadow-[0_20px_36px_rgba(0,0,0,0.09)]"
              />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
}
