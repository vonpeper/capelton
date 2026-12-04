"use client";

import React from "react";
import { MessageCircle, CheckCircle2, ArrowRight, ShieldCheck, Clock, Sparkles } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { trackWhatsAppClick } from "@/lib/analytics";
import { CONTACT_INFO } from "@/lib/data";

export default function VentaRentaSection() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const vr = data.ventaRenta;

  return (
    <section id="modalidades" className="py-20 sm:py-28 bg-[#f5f5f7] text-[#1d1d1f] relative overflow-hidden scroll-mt-20">
      <span id="cotizacion" className="absolute -top-24 pointer-events-none" />
      {/* Ambient Breathing Radial Pulse in Capelton Green */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-capelton-green/12 via-capelton-green/4 to-transparent rounded-full blur-[150px] pointer-events-none animate-pulse duration-[5000ms]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="text-xs sm:text-sm font-semibold text-capelton-green uppercase tracking-wider block mb-2">
              {t("Modalidades de Adquisición", "Acquisition Options")}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1] mb-3">
              {language === "en" ? (
                <>
                  Two tailored schemes.
                  <br />
                  Direct sale or flexible rental.
                </>
              ) : vr?.heading && (vr.heading.includes("<br") || vr.heading.includes("\n")) ? (
                vr.heading.split(/<br\s*\/?>|\n/i).map((part, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <br />}
                    {part.trim()}
                  </React.Fragment>
                ))
              ) : (
                <>
                  Dos esquemas a tu medida.
                  <br />
                  Venta directa o Renta flexible.
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              {t(
                "Soluciones adaptadas a los tiempos, logística y presupuesto de tu obra o empresa.",
                "Solutions adapted to the timeline, logistics, and budget of your site or business."
              )}
            </p>
          </div>
        </FadeIn>

        {/* Dual Cards Grid: Venta Directa & Renta Flexible */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* VENTA CARD */}
          <FadeIn direction="up" delay={80}>
            <div className="bg-white rounded-[28px] sm:rounded-[32px] p-7 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)] border border-neutral-100 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#86868b] bg-[#f5f5f7] px-3.5 py-1.5 rounded-full">
                    {t("Activo Patrimonial", "Capital Asset")}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#f5f5f7] flex items-center justify-center text-black">
                    <ShieldCheck className="w-5 h-5 text-capelton-green" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-black tracking-tight mb-6">
                  {t("Venta Directa", "Direct Sale")}
                </h3>

                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t(
                        "Unidades nuevas con disponibilidad sujeta a confirmación según modelo y envíos a todo México.",
                        "Brand-new units with availability subject to confirmation per model and nationwide shipping across Mexico."
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t(
                        "Muros de panel sándwich de 3” (ignífugo y termoacústico) y pisos SPC.",
                        "3\" sandwich panel walls (flame-retardant and thermo-acoustic) with durable SPC flooring."
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t(
                        "Estructura de acero de alta resistencia y garantía integral de fábrica.",
                        "High-strength structural steel frame with comprehensive factory warranty."
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* BOTÓN PROTAGÓNICO DE VENTA */}
              <div className="pt-2">
                <a
                  href={CONTACT_INFO.ventas.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("ventas", "venta_renta_section")}
                  className="w-full py-4 sm:py-5 px-8 rounded-full text-base font-bold text-white bg-black hover:bg-capelton-green transition-all duration-300 shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2.5 group"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>{t("Cotizar compra", "Quote for Purchase")}</span>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform" />
                </a>
                <div className="flex items-center justify-center gap-2 mt-3 text-[11px] text-[#86868b]">
                  <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
                  <span>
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
            </div>
          </FadeIn>

          {/* RENTA CARD */}
          <FadeIn direction="up" delay={160}>
            <div className="bg-white rounded-[28px] sm:rounded-[32px] p-7 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)] border-2 border-capelton-green/30 hover:border-capelton-green hover:shadow-[0_16px_40px_rgba(0,177,64,0.12)] transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t("Esquema Operativo", "Operating Scheme")}</span>
                  </span>
                  <div className="w-9 h-9 rounded-full bg-capelton-green/10 flex items-center justify-center text-capelton-green">
                    <Clock className="w-5 h-5 text-capelton-green" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-black tracking-tight mb-6">
                  {t("Renta Flexible", "Flexible Rental")}
                </h3>

                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t(
                        "Contratos mensuales adaptados al cronograma y duración de tu proyecto.",
                        "Monthly lease terms adapted to your project's timeline and duration."
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t(
                        "Flota en inventario con alta disponibilidad para despliegue ágil en sitio.",
                        "Inventory fleet with high availability for rapid on-site deployment."
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1d1d1f]">
                      {t(
                        "Servicio confiable y asistencia técnica directa durante todo el periodo.",
                        "Reliable service and direct technical support throughout the entire period."
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* BOTÓN PROTAGÓNICO DE RENTA */}
              <div className="pt-2">
                <a
                  href={CONTACT_INFO.rentas.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("rentas", "venta_renta_section")}
                  className="w-full py-4 sm:py-5 px-8 rounded-full text-base font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all duration-300 shadow-[0_10px_30px_rgba(0,177,64,0.35)] hover:shadow-[0_14px_40px_rgba(0,177,64,0.5)] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2.5 group"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>{t("Consultar disponibilidad", "Check Availability")}</span>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform" />
                </a>
                <div className="flex items-center justify-center gap-2 mt-3 text-[11px] text-[#86868b]">
                  <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
                  <span>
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
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
