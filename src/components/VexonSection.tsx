"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";

export default function VexonSection() {
  const { t } = useLanguage();

  return (
    <section
      id="vexon"
      className="py-12 sm:py-16 bg-[#f5f5f7] text-[#1d1d1f] relative overflow-hidden border-t border-black/5 scroll-mt-24"
    >
      <span id="alianzas" className="absolute -top-24 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn direction="up">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-black/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.03)]">
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left">
              <div className="relative w-44 h-16 shrink-0 flex items-center justify-center p-2 bg-[#fbfbfd] rounded-2xl border border-black/5">
                <Image
                  src="/images/clients/logo-vexon-oficial.png"
                  alt="VEXON by CAPELTON"
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="176px"
                  className="object-contain p-1.5"
                />
              </div>

              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#007a2c] bg-capelton-green/10 px-3 py-1 rounded-full mb-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                  <span>{t("Distribuidor Autorizado", "Authorized Distributor")}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#111827] tracking-tight mb-1.5">
                  VEXON by CAPELTON
                </h2>
                <p className="text-xs sm:text-sm text-[#515154] leading-relaxed">
                  {t(
                    "Atención comercial para proyectos de venta y renta en Jalisco y la zona Occidente con respaldo directo de planta.",
                    "Regional sales and rental service across Jalisco and Western Mexico, backed by CAPELTON manufacturing."
                  )}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/5 flex items-start sm:items-center gap-2.5 text-[11px] sm:text-xs text-[#6e6e73]">
              <ShieldCheck className="w-4 h-4 text-capelton-green shrink-0 mt-0.5 sm:mt-0" />
              <p className="leading-relaxed">
                {t(
                  "Adquiere o renta unidades CAPELTON únicamente con distribuidores autorizados o directamente con nuestra planta para asegurar su autenticidad y garantía aplicable.",
                  "Purchase or rent CAPELTON units exclusively through authorized distributors or directly from our factory to ensure authenticity and applicable warranty coverage."
                )}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
