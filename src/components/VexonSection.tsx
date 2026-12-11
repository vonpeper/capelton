"use client";

import React from "react";
import Image from "next/image";
import { AlertTriangle, MapPin, ShieldCheck, MessageCircle, Compass } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { COMMERCIAL_WHATSAPP_NUMBER } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function VexonSection() {
  const { t, language } = useLanguage();

  const regionalWaText =
    language === "en"
      ? "Hello, I would like regional sales or rental assistance for Jalisco / Western Mexico through VEXON by CAPELTON."
      : "Hola, me interesa recibir atención comercial regional en Jalisco / Occidente con VEXON by CAPELTON.";
  const regionalWaUrl = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    regionalWaText
  )}`;

  return (
    <section
      id="vexon"
      className="py-16 sm:py-24 bg-[#f5f5f7] text-[#1d1d1f] relative overflow-hidden border-t border-black/5 scroll-mt-24"
    >
      <span id="alianzas" className="absolute -top-24 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn direction="up">
          <div className="bg-white rounded-[32px] p-6 sm:p-12 border border-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-3.5 py-1 rounded-full mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t("ATENCIÓN COMERCIAL REGIONAL · JALISCO / OCCIDENTE", "REGIONAL COMMERCIAL NETWORK · JALISCO")}</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111827] tracking-tight mb-2">
                {t("VEXON by CAPELTON", "VEXON by CAPELTON")}
              </h2>
              <p className="text-xs sm:text-sm text-[#515154] font-normal leading-relaxed">
                {t(
                  "Atención comercial regional y asesoría especializada para proyectos en Jalisco y Zona Occidente con respaldo directo de planta CAPELTON.",
                  "Regional commercial assistance and authorized unit delivery for projects across Jalisco and Western Mexico, backed by CAPELTON manufacturing."
                )}
              </p>
            </div>

            {/* VEXON by CAPELTON Regional Card */}
            <div className="bg-[#fbfbfd] rounded-2xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-6">
              <div className="relative w-48 h-16 shrink-0 flex items-center justify-center p-2 bg-white rounded-xl border border-black/5">
                <Image
                  src="/images/clients/logo-vexon-oficial.png"
                  alt="VEXON by CAPELTON - Atención comercial regional en Jalisco y Occidente"
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="192px"
                  className="object-contain p-1"
                />
              </div>
              <div className="text-center sm:text-left flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide bg-capelton-green/10 text-[#007a2c] border border-capelton-green/30 px-3 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5 text-capelton-green" />
                    {t("Distribuidor Autorizado de Fábrica", "Authorized Factory Distributor")}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#111827] mb-1">
                  {t("VEXON by CAPELTON · Jalisco y Occidente", "VEXON by CAPELTON · Jalisco & West Mexico")}
                </h3>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-[#515154] font-medium mb-2.5">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>{t("Jalisco / Zona Occidente de México", "Jalisco / Western Mexico Region")}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>{t("Venta y Renta · Atención Local", "Sales & Rentals · Regional Service")}</span>
                  </span>
                </div>
                <p className="text-xs text-[#515154] leading-relaxed mb-4">
                  {t(
                    "Asesoría para proyectos industriales, parques logísticos y frentes de obra en Guadalajara y todo Jalisco con especificaciones homologadas CAPELTON.",
                    "Commercial advisory for industrial parks, logistics hubs, and active jobsites in Guadalajara and Jalisco with CAPELTON specifications."
                  )}
                </p>
                <a
                  href={regionalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-department="ventas"
                  data-tracking-context="vexon_jalisco_whatsapp"
                  onClick={() => trackWhatsAppClick("ventas", "vexon_jalisco_whatsapp")}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white text-xs font-extrabold transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                  <span>{t("Atención regional Jalisco / Occidente", "Contact Jalisco / West Team")}</span>
                </a>
              </div>
            </div>

            {/* Authenticity & Warranty Notice */}
            <div className="mt-6 max-w-3xl mx-auto flex items-start sm:items-center gap-3 px-4 py-3 rounded-2xl bg-amber-500/[0.08] border border-amber-500/20 text-left">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
              <p className="text-[11px] sm:text-xs text-[#515154] leading-relaxed">
                <strong className="text-black font-semibold">
                  {t("Aviso importante:", "Important notice:")}{" "}
                </strong>
                {t(
                  "Para garantizar la autenticidad, calidad constructiva y cobertura de garantía aplicable conforme a condiciones comerciales, adquiere o renta unidades CAPELTON únicamente con distribuidores autorizados o directamente con nuestra planta.",
                  "To ensure authenticity, structural standards, and applicable warranty coverage per commercial terms, purchase or rent CAPELTON units exclusively through authorized distributors or directly from our factory."
                )}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
