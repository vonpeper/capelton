"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";

export default function HeroFlagshipShowcase() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const hero = data.hero;

  return (
    <div className="relative z-10 w-full max-w-[1520px] mx-auto px-2 sm:px-4 lg:px-6 mt-0 mb-0 select-none flex flex-col items-center">
      {/* Monumental Double-Size Floating Stage */}
      <div className="relative w-full h-[190px] sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[380px] flex items-center justify-center">
        {/* Smooth Floating Effect */}
        <motion.div
          animate={{
            y: [-6, 6, -6],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          <div className="relative w-full h-full max-w-[1440px]">
            <Image
              src={hero.flagshipImage || "/images/models/cm10m.png?v=20261014c"}
              alt="Capelton CM-10M Flagship"
              fill
              priority
              sizes="(max-width: 1520px) 100vw, 1500px"
              className="object-contain filter drop-shadow-[0_22px_38px_rgba(0,0,0,0.08)]"
              unoptimized
            />
          </div>
        </motion.div>
      </div>

    </div>
  );
}
