"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, ArrowRight, Building2 } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SciFiHeading from "@/components/SciFiHeading";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { CONTACT_INFO } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function AboutSection() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const cmsAbout = data.aboutSection;

  return (
    <section id="cotizacion" className="py-24 sm:py-32 bg-[#f5f5f7] text-[#1d1d1f] relative overflow-hidden border-t border-black/5 scroll-mt-24">
      {/* Ambient Breathing Radial Pulse in Capelton Green */}
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-r from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[140px] pointer-events-none animate-pulse duration-[6000ms]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs sm:text-sm font-semibold text-capelton-green uppercase tracking-wider block mb-3">
              {language === "en" ? cmsAbout?.eyebrowEn || "DIRECT MANUFACTURING · TAILORED ADVICE" : cmsAbout?.eyebrow || "FABRICACIÓN DIRECTA · ASESORÍA EN SITIO"}
            </span>
            <SciFiHeading
              text={language === "en"
                ? cmsAbout?.headingEn || "Ready to Configure the Right Workspace for Your Project?"
                : cmsAbout?.heading || "¿Listo para cotizar el espacio móvil de tu proyecto?"}
              as="h2"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.12] mb-4"
              showLaser={false}
              showHudTag={false}
              duration={700}
            />
            <p className="text-sm sm:text-base text-[#515154] font-normal leading-relaxed">
              {t(
                "Fabricamos en nuestra planta de Metepec con estructura y chasis de acero de alta resistencia, muros de panel sándwich de 3” ignífugo y pisos SPC mineral. Recibe asesoría técnica directa, planos de distribución y propuesta formal con logística incluida.",
                "Manufactured in our Metepec facility with high-strength steel chassis, certified 3” flame-retardant sandwich panels, and SPC mineral flooring. Tailored technical consultation, floor plans, and factory proposals with nationwide logistics included."
              )}
            </p>
          </div>
        </FadeIn>

        {/* Closing Contact Channels Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Card 1: Ventas Directas */}
          <FadeIn direction="up" delay={80}>
            <div className="bg-white rounded-[28px] p-7 sm:p-9 border border-black/5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between h-full">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-3 py-1 rounded-full inline-block mb-4">
                  {t("Ventas de Fábrica", "Factory Direct Sales")}
                </span>
                <h3 className="text-2xl font-bold text-black tracking-tight mb-2">
                  {t("Fabricación y Venta", "Direct Manufacturing & Sale")}
                </h3>
                <p className="text-xs sm:text-sm text-[#6e6e73] font-normal leading-relaxed mb-6">
                  {t(
                    "Oficinas móviles, casetas, dormitorios y módulos a la medida para entrega en cualquier estado del país.",
                    "Mobile offices, portable booths, crew quarters, and custom builds with nationwide logistics."
                  )}
                </p>
              </div>

              <div>
                <a
                  href={CONTACT_INFO.ventas.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("ventas", "closing_ventas")}
                  className="w-full py-4 px-6 rounded-full text-xs sm:text-sm font-bold text-white bg-black hover:bg-capelton-green transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 group"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t("Cotizar Venta por WhatsApp", "Quote Purchase via WhatsApp")}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
                <span className="text-[11px] text-[#86868b] block text-center mt-2.5">
                  {t("Llamada directa:", "Direct call:")}{" "}
                  <a
                    href={CONTACT_INFO.ventas.telHref}
                    className="text-black hover:text-capelton-green font-semibold transition-colors"
                  >
                    {CONTACT_INFO.ventas.phone}
                  </a>
                </span>
              </div>
            </div>
          </FadeIn>

          {/* Card 2: Rentas */}
          <FadeIn direction="up" delay={140}>
            <div className="bg-white rounded-[28px] p-7 sm:p-9 border border-black/5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between h-full">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1d1d1f] bg-[#f5f5f7] px-3 py-1 rounded-full inline-block mb-4">
                  {t("Renta Inmediata", "Immediate Rental")}
                </span>
                <h3 className="text-2xl font-bold text-black tracking-tight mb-2">
                  {t("Renta Flexible por Proyecto", "Flexible Project Rental")}
                </h3>
                <p className="text-xs sm:text-sm text-[#6e6e73] font-normal leading-relaxed mb-6">
                  {t(
                    "Unidades disponibles en inventario para entrega rápida en obra sin inversión inicial de capital.",
                    "Units available in inventory for rapid jobsite delivery without upfront capital investment."
                  )}
                </p>
              </div>

              <div>
                <a
                  href={CONTACT_INFO.rentas.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("rentas", "closing_rentas")}
                  className="w-full py-4 px-6 rounded-full text-xs sm:text-sm font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all shadow-[0_4px_15px_rgba(0,177,64,0.3)] hover:shadow-[0_8px_25px_rgba(0,177,64,0.45)] flex items-center justify-center gap-2 group"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t("Cotizar Renta por WhatsApp", "Quote Rental via WhatsApp")}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
                <span className="text-[11px] text-[#86868b] block text-center mt-2.5">
                  {t("Llamada directa:", "Direct call:")}{" "}
                  <a
                    href={CONTACT_INFO.rentas.telHref}
                    className="text-black hover:text-capelton-green font-semibold transition-colors"
                  >
                    {CONTACT_INFO.rentas.phone}
                  </a>
                </span>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom Institutional Link */}
        <FadeIn direction="up" delay={200}>
          <div className="text-center pt-4 border-t border-black/5">
            <Link
              href="/nosotros"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0066cc] hover:underline group"
            >
              <Building2 className="w-4 h-4 text-capelton-green" />
              <span>
                {t(
                  "Conoce más sobre nuestra historia, valores y planta de fabricación en Nosotros",
                  "Learn more about our history, values, and manufacturing plant in About Us"
                )}
              </span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
