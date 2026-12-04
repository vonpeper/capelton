"use client";

import React from "react";
import { MessageCircle, PhoneCall, Sparkles } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_INFO } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function CustomProjectsBanner() {
  const { t, language } = useLanguage();

  const whatsappMessage =
    language === "en"
      ? "Hello, I would like to quote a custom mobile workspace project tailored to our requirements."
      : "Hola, me interesa cotizar un proyecto móvil personalizado a la medida de mis requerimientos.";

  const whatsappUrl = `${CONTACT_INFO.ventas.waLink}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section
      id="proyectos-a-la-medida"
      className="py-16 sm:py-24 bg-[#0d1117] text-white relative overflow-hidden border-t border-b border-white/5 scroll-mt-20"
    >
      {/* Ambient Breathing Glow in Capelton Green */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-capelton-green/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeIn direction="up">
          {/* Eyebrow badge */}
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-capelton-green bg-capelton-green/10 border border-capelton-green/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {t("PROYECTOS PERSONALIZADOS", "CUSTOM PROJECTS")}
          </span>

          {/* Main punchy question / headline */}
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15] mb-4">
            {t("¿No encontraste lo que buscabas?", "Didn't find what you were looking for?")}
          </h2>

          {/* Clean subtitle */}
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            {t(
              "Diseñamos y fabricamos espacios móviles y modulares sobre plano para resolver cualquier requerimiento técnico u operativo.",
              "We design and engineer custom mobile and modular workspaces built to match your exact jobsite specifications."
            )}
          </p>

          {/* Direct conversion actions: WhatsApp and Phone Call */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            {/* CTA 1: Cotizar por WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("ventas", "cta_proyectos_personalizados_whatsapp")}
              title={t("WhatsApp Ventas: 55 2964 0104", "WhatsApp Sales: +52 55 2964 0104")}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all duration-300 shadow-[0_4px_18px_rgba(0,177,64,0.35)] hover:shadow-[0_6px_26px_rgba(0,177,64,0.5)] flex items-center justify-center gap-2.5 group"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>{t("Cotizar por WhatsApp", "Quote via WhatsApp")}</span>
            </a>

            {/* CTA 2: Llamada Directa */}
            <a
              href={CONTACT_INFO.ventas.telHref}
              title={t("Llamar directamente: 55 2964 0104", "Direct Call: +52 55 2964 0104")}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 transition-all duration-300 shadow-sm flex items-center justify-center gap-2.5 group"
            >
              <PhoneCall className="w-4 h-4 text-capelton-green" />
              <span>{t("Llamar al 55 2964 0104", "Call +52 55 2964 0104")}</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
