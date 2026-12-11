"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";

const VERIFIED_CLIENT_LOGOS = [
  { name: "CFE", src: "/images/clients/Logo_CFE-1.svg" },
  { name: "SEMAR", src: "/images/clients/Logo_Semar-1.svg" },
  { name: "Tren Maya", src: "/images/clients/Logo_TrenMaya-1.png" },
  { name: "Liverpool", src: "/images/clients/Logo_Liverpool-1.png" },
  { name: "Michelin", src: "/images/clients/Logo_Michelin-1.png" },
  { name: "Bayer", src: "/images/clients/Logo_Bayer-1.png" },
  { name: "Cemex", src: "/images/clients/Logo_Cemex-1.png" },
  { name: "Bosch", src: "/images/clients/Logo_Bosch-1.png" },
  { name: "ICA Fluor", src: "/images/clients/Logo_IcaFluor-1.png" },
  { name: "Engie", src: "/images/clients/Logo_Engie-1.png" },
  { name: "Poder Judicial", src: "/images/clients/Logo_PoderJudicial-1.png" },
  { name: "Steren", src: "/images/clients/Logo_Steren-1.png" },
];

export default function ClientsSection() {
  const { t } = useLanguage();
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="clientes"
      className="py-8 sm:py-11 bg-[#fafafa] text-[#1d1d1f] relative overflow-hidden border-t border-black/[0.06] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn direction="up">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2.5 mb-4 sm:mb-5">
            <div className="text-center sm:text-left max-w-2xl">
              <span className="text-xs font-bold text-capelton-green uppercase tracking-wider block mb-1.5">
                {t("Respaldo Institucional y Corporativo", "Institutional & Corporate Backing")}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111827] leading-[1.12]">
                {t(
                  "Empresas e instituciones que confían en nuestras unidades.",
                  "Leading Companies & Institutions That Trust Our Units."
                )}
              </h2>
            </div>

            <div className="flex justify-center sm:justify-end">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#515154] bg-white hover:bg-neutral-100 border border-black/10 transition-colors cursor-pointer"
                aria-label={
                  isPaused
                    ? t("Reanudar carrusel de logotipos de clientes", "Resume client logos carousel")
                    : t("Pausar carrusel de logotipos de clientes", "Pause client logos carousel")
                }
              >
                {isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 text-capelton-green" />
                    <span>{t("Reanudar", "Resume")}</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 text-capelton-green" />
                    <span>{t("Pausar", "Pause")}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </FadeIn>

        {/* High-Visibility Client Marquee */}
        <FadeIn direction="up" delay={60}>
          <div className="relative w-full overflow-hidden py-2">
            {/* Subtle edge fade gradients */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#fafafa] to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#fafafa] to-transparent z-10"
            />

            <div className="animate-marquee flex items-center" data-paused={isPaused ? "true" : "false"}>
              {[...VERIFIED_CLIENT_LOGOS, ...VERIFIED_CLIENT_LOGOS].map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="group/logo relative w-44 sm:w-56 md:w-64 h-16 sm:h-20 md:h-24 shrink-0 mx-3.5 sm:mx-6 flex items-center justify-center select-none"
                >
                  <Image
                    src={client.src}
                    alt={`Logotipo institucional ${client.name} - Cliente de Capelton México`}
                    fill
                    loading="eager"
                    fetchPriority="low"
                    decoding="async"
                    sizes="(max-width: 640px) 190px, (max-width: 1024px) 240px, 280px"
                    className="object-contain p-1 transition-opacity duration-300 opacity-85 group-hover/logo:opacity-100"
                    style={{
                      filter: "brightness(0) saturate(100%)",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
