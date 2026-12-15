"use client";

import React from "react";
import Image from "next/image";
import {
  Camera,
  MessageCircle,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { COMMERCIAL_WHATSAPP_NUMBER, CONTACT_INFO } from "@/lib/data";

const VISUAL_REFERENCES = [
  {
    src: "/images/proyectos/custom-interior-ejecutivo-720w.webp",
    altEs: "Interior ejecutivo personalizado CAPELTON con cocineta, TV, sala de juntas y clima",
    altEn: "Real custom CAPELTON executive interior with kitchenette, meeting area, TV & HVAC",
    badgeEs: "Proyecto real",
    badgeEn: "Real Build",
    isRealPhoto: true,
    titleEs: "Interior Ejecutivo Equipado",
    titleEn: "Custom Executive Interior",
    subEs: "Cocineta, mesa de juntas, muebles y aire acondicionado",
    subEn: "Fitted kitchenette, meeting table, cabinetry & AC",
  },
  {
    src: "/images/proyectos/custom-terraza-negra-720w.webp",
    altEs: "Showroom negro CAPELTON con ventanería panorámica y terraza superior en planta",
    altEn: "Real custom CAPELTON black panoramic showroom with upper deck in plant",
    badgeEs: "Proyecto real",
    badgeEn: "Real Build",
    isRealPhoto: true,
    titleEs: "Showroom con Terraza Superior",
    titleEn: "Upper-Deck Panoramic Showroom",
    subEs: "Ventanales panorámicos, acceso doble y terraza superior",
    subEn: "Full glass glazing, double doors & rooftop deck",
  },
  {
    src: "/images/proyectos/custom-showroom-madera-720w.webp",
    altEs: "Pabellón modular CAPELTON con fachada de madera, ventanal panorámico y acceso",
    altEn: "Real custom CAPELTON timber-cladding modular showroom pavilion",
    badgeEs: "Proyecto real",
    badgeEn: "Real Build",
    isRealPhoto: true,
    titleEs: "Pabellón Comercial Madera & Cristal",
    titleEn: "Timber & Glass Showroom Pavilion",
    subEs: "Fachada en madera, ventanales y acceso con escalinata",
    subEn: "Wood-clad exterior, wide windows & entry steps",
  },
];

export default function CustomProjectsBanner() {
  const { t, language } = useLanguage();

  const whatsappMessage =
    language === "en"
      ? "Hello, I would like to develop and quote a custom mobile project (Custom Design) tailored to our specifications with CAPELTON."
      : "Hola, me interesa desarrollar y cotizar un proyecto personalizado (Custom Design) a la medida con CAPELTON.";

  const whatsappUrl = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      id="custom-design"
      style={{ backgroundColor: "#050709", color: "#ffffff" }}
      className="py-16 sm:py-24 bg-[#050709] text-white relative overflow-hidden border-y border-white/10 scroll-mt-24"
    >
      <span id="proyectos-a-la-medida" className="absolute -top-24 pointer-events-none" />

      {/* Subtle Ambient Accent Glow */}
      <div className="absolute -top-24 right-1/4 w-[600px] h-[360px] bg-capelton-green/12 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Two-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-12">
          <div className="lg:col-span-6 space-y-4">
            <FadeIn direction="up">
              <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-capelton-green">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t("CUSTOM DESIGN · A LA MEDIDA", "CUSTOM DESIGN · MADE TO ORDER")}</span>
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight text-capelton-green leading-[1.2] mb-3">
                {t(
                  "Diseñamos y fabricamos soluciones especiales a la medida de tu proyecto",
                  "We design and build custom spaces tailored to your project"
                )}
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed mb-6 max-w-lg">
                {t(
                  "Si tu proyecto necesita dimensiones, divisiones o acabados específicos distintos a los de catálogo, fabricamos una unidad adaptada a lo que buscas.",
                  "If your project needs specific dimensions, interior partitions, or finishes beyond our standard catalog, we build a unit tailored to your needs."
                )}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-department="ventas"
                  data-tracking-context="custom_design_whatsapp"
                  title={t("WhatsApp Ventas: 55 2964 0104", "WhatsApp Sales: +52 55 2964 0104")}
                  className="px-7 py-4 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all duration-300 shadow-[0_6px_24px_rgba(0,177,64,0.4)] hover:shadow-[0_8px_32px_rgba(0,177,64,0.55)] flex items-center justify-center gap-2.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                  <span>{t("COTIZA TU PROYECTO A LA MEDIDA", "QUOTE YOUR CUSTOM PROJECT")}</span>
                </a>

                <a
                  href={CONTACT_INFO.ventas.telHref}
                  data-department="ventas"
                  data-tracking-context="custom_design_phone"
                  title={t("Llamar directamente: 55 2964 0104", "Direct Call: +52 55 2964 0104")}
                  className="px-6 py-4 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300 flex items-center justify-center gap-2.5 whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 text-capelton-green shrink-0" />
                  <span>{t("Llamar 55 2964 0104", "Call +52 55 2964 0104")}</span>
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Featured Real Custom Project Photography */}
          <div className="lg:col-span-6">
            <FadeIn direction="up" delay={80}>
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-capelton-green/35 p-4 sm:p-5 shadow-2xl">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-capelton-green/20 text-capelton-green border border-capelton-green/40">
                    <Camera className="w-3 h-3" />
                    <span>{t("Proyecto Real · Custom Design", "Real Build · Glass Showroom")}</span>
                  </span>
                </div>

                <div className="relative w-full h-[240px] sm:h-[310px] rounded-2xl bg-black overflow-hidden border border-white/10">
                  <Image
                    src="/images/proyectos/custom-showroom-glass.webp"
                    alt={t(
                      "Fotografía real de pabellón showroom modular acristalado con pergolado de madera fabricado por CAPELTON",
                      "Real photograph of a custom CAPELTON glass curtain-wall modular showroom with timber louvers"
                    )}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>

                <p className="text-xs text-neutral-300 mt-3 leading-relaxed">
                  {t(
                    "Showroom acristalado con estructura negra, puertas dobles y aleros abatibles con duela tipo madera.",
                    "Glazed showroom with black steel frame, double glass doors, and wood-look louver canopies."
                  )}
                </p>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Visual Reference Row */}
        <FadeIn direction="up" delay={160}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VISUAL_REFERENCES.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden bg-white/[0.04] border border-white/10 flex flex-col"
              >
                <div className="relative w-full h-44 bg-neutral-950/70">
                  <Image
                    src={item.src}
                    alt={language === "en" ? item.altEn : item.altEs}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={item.isRealPhoto ? "object-cover" : "object-contain p-3"}
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border bg-capelton-green/85 text-white border-capelton-green">
                    <Camera className="w-3 h-3" />
                    <span>{language === "en" ? item.badgeEn : item.badgeEs}</span>
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-white">
                    {language === "en" ? item.titleEn : item.titleEs}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    {language === "en" ? item.subEn : item.subEs}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
