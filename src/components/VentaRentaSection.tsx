"use client";

import React from "react";
import { MessageCircle, CheckCircle2, ArrowRight, Building2, Clock } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_INFO, getCommercialWhatsAppUrl } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function VentaRentaSection() {
  const { t, language } = useLanguage();
  const ventaWaUrl = getCommercialWhatsAppUrl("venta", language);
  const rentaWaUrl = getCommercialWhatsAppUrl("renta", language);

  return (
    <section
      id="venta-renta"
      className="py-16 sm:py-24 bg-[#f5f5f7] text-[#1d1d1f] relative overflow-hidden scroll-mt-24"
    >
      <span id="modalidades" className="absolute -top-24 pointer-events-none" />
      <span id="cotizacion" className="absolute -top-24 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <span className="text-xs font-bold text-capelton-green uppercase tracking-wider block mb-2">
              {t("ESQUEMAS COMERCIALES", "ACQUISITION OPTIONS")}
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111827] leading-[1.1] mb-3">
              {t(
                "Elige el esquema ideal para tu operación",
                "Choose the Ideal Scheme for Your Operation"
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#515154] font-normal leading-relaxed">
              {t(
                "Atención directa por WhatsApp para compra de unidades nuevas o renta de espacios de trabajo.",
                "Direct WhatsApp commercial support for purchasing new units or renting mobile workspaces."
              )}
            </p>
          </div>
        </FadeIn>

        {/* Dual Equal-Weight Cards Grid: COMPRA TU OFICINA MÓVIL & RENTA TU OFICINA MÓVIL */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* COLUMNA 1: COMPRA TU OFICINA MÓVIL */}
          <FadeIn direction="up" delay={60}>
            <div className="bg-white rounded-[28px] sm:rounded-[32px] p-7 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-black/10 hover:border-capelton-green/60 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#007a2c] bg-capelton-green/12 border border-capelton-green/30 px-3.5 py-1.5 rounded-full">
                    {t("VENTA DIRECTA", "DIRECT PURCHASE")}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-capelton-green/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-capelton-green" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight mb-3">
                  {t("COMPRA TU OFICINA MÓVIL", "BUY YOUR MOBILE OFFICE")}
                </h3>

                <p className="text-sm text-[#515154] leading-relaxed mb-6">
                  {t(
                    "Una solución para empresas que necesitan espacios de trabajo de manera permanente o recurrente.",
                    "A solid solution for companies requiring workspaces on a permanent or recurring basis."
                  )}
                </p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t("Adquiere un activo para tu empresa.", "Acquire a long-term asset for your company.")}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t("Aprovecha la unidad en diferentes proyectos.", "Redeploy the unit across multiple project sites.")}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t("Consulta nuestras opciones de personalización.", "Explore our custom layout and build options.")}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t("Conoce nuestros modelos y configuraciones.", "Review our standard models and configurations.")}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={ventaWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-department="ventas"
                  data-tracking-context="venta_renta_section_venta"
                  onClick={() => trackWhatsAppClick("ventas", "closing_venta")}
                  className="w-full py-4 sm:py-5 px-8 rounded-full text-sm sm:text-base font-extrabold uppercase tracking-wide text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all duration-300 shadow-[0_10px_28px_rgba(0,177,64,0.3)] hover:shadow-[0_14px_36px_rgba(0,177,64,0.45)] flex items-center justify-center gap-2.5 group"
                >
                  <MessageCircle className="w-5 h-5 fill-white shrink-0" />
                  <span>{t("COTIZAR COMPRA", "QUOTE PURCHASE")}</span>
                  <ArrowRight className="w-5 h-5 transform motion-safe:group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex items-center justify-center gap-2 mt-3 text-[11px] text-[#6e6e73]">
                  <span className="w-1.5 h-1.5 rounded-full bg-capelton-green" />
                  <span>
                    {t("Llamada directa:", "Direct call:")}{" "}
                    <a
                      href={CONTACT_INFO.ventas.telHref}
                      className="text-[#111827] hover:text-capelton-green font-semibold transition-colors"
                    >
                      {CONTACT_INFO.ventas.phone}
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* COLUMNA 2: RENTA TU OFICINA MÓVIL */}
          <FadeIn direction="up" delay={120}>
            <div className="bg-white rounded-[28px] sm:rounded-[32px] p-7 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-black/10 hover:border-[#111827]/60 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-white bg-[#111827] px-3.5 py-1.5 rounded-full">
                    {t("RENTA FLEXIBLE", "FLEXIBLE RENTAL")}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-black/[0.05] flex items-center justify-center">
                    <Clock className="w-5 h-5 text-[#111827]" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight mb-3">
                  {t("RENTA TU OFICINA MÓVIL", "RENT YOUR MOBILE OFFICE")}
                </h3>

                <p className="text-sm text-[#515154] leading-relaxed mb-6">
                  {t(
                    "Una solución práctica para proyectos temporales, necesidades operativas y espacios de trabajo durante periodos determinados.",
                    "A practical solution for temporary projects, field operations, and workspaces needed for defined timeframes."
                  )}
                </p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t("Reduce el desembolso inicial.", "Reduce upfront capital outlay.")}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t(
                        "Utiliza el espacio durante el periodo que lo necesites, conforme a las condiciones de contratación.",
                        "Use the space for the period you require, subject to agreement terms."
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t("Consulta los modelos disponibles.", "Check currently available rental models.")}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t(
                        "Evita adquirir una unidad cuando tu necesidad es temporal.",
                        "Avoid purchasing a unit when your operational need is temporary."
                      )}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={rentaWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-department="rentas"
                  data-tracking-context="venta_renta_section_renta"
                  onClick={() => trackWhatsAppClick("rentas", "closing_renta")}
                  className="w-full py-4 sm:py-5 px-8 rounded-full text-sm sm:text-base font-extrabold uppercase tracking-wide text-white bg-[#111827] hover:bg-black border border-neutral-800 transition-all duration-300 shadow-[0_10px_28px_rgba(17,24,39,0.22)] hover:shadow-[0_14px_36px_rgba(17,24,39,0.34)] flex items-center justify-center gap-2.5 group"
                >
                  <MessageCircle className="w-5 h-5 text-capelton-green shrink-0" />
                  <span>{t("COTIZAR RENTA", "QUOTE RENTAL")}</span>
                  <ArrowRight className="w-5 h-5 transform motion-safe:group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex items-center justify-center gap-2 mt-3 text-[11px] text-[#6e6e73]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111827]" />
                  <span>
                    {t("Llamada directa:", "Direct call:")}{" "}
                    <a
                      href={CONTACT_INFO.ventas.telHref}
                      className="text-[#111827] hover:text-capelton-green font-semibold transition-colors"
                    >
                      {CONTACT_INFO.ventas.phone}
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
