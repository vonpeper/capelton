"use client";

import React from "react";
import Image from "next/image";
import {
  Box,
  Camera,
  Layers,
  MessageCircle,
  Network,
  Paintbrush,
  PhoneCall,
  Sparkles,
  Zap,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { COMMERCIAL_WHATSAPP_NUMBER, CONTACT_INFO } from "@/lib/data";

const CUSTOM_PILLARS = [
  {
    icon: Layers,
    titleEs: "Distribuciones y Privados",
    titleEn: "Custom Layouts & Partitions",
    descEs:
      "Oficinas privadas, salas de juntas, sanitarios integrados, recepciones y ubicaciones específicas de puertas o ventanas.",
    descEn:
      "Private executive offices, conference zones, integrated restrooms, reception counters, and tailored door or window placements.",
  },
  {
    icon: Paintbrush,
    titleEs: "Acabados e Imagen Corporativa",
    titleEn: "Interior & Exterior Finishes",
    descEs:
      "Pisos SPC de uso rudo, mobiliario a la medida en melamina, rotulación y acabados exteriores adaptados a tu marca.",
    descEn:
      "Heavy-duty SPC flooring, custom melamine workstations, and exterior finishes ready for corporate branding.",
  },
  {
    icon: Zap,
    titleEs: "Instalaciones Eléctricas y Clima",
    titleEn: "Electrical & HVAC Systems",
    descEs:
      "Circuitos 127V/220V bajo norma NOM, voz y datos, iluminación LED y aire acondicionado minisplit según requerimiento.",
    descEn:
      "NOM-standard electrical circuits, voice & data cabling, LED lighting, and minisplit climate control tailored to your load.",
  },
  {
    icon: Network,
    titleEs: "Complejos Multi-Módulo",
    titleEn: "Multi-Unit Complexes",
    descEs:
      "Interconexión de dos o más módulos para ampliar oficinas corporativas, campamentos, comedores o clínicas en sitio.",
    descEn:
      "Coordinated multi-module interconnections to expand corporate headquarters, base camps, dining halls, or clinics.",
  },
];

const VISUAL_REFERENCES = [
  {
    src: "/images/proyectos/MICHELIN.webp",
    altEs: "Módulo comercial CAPELTON fabricado a la medida para Michelin Car Center en CDMX",
    altEn: "Real custom CAPELTON commercial hub deployed for Michelin Car Center",
    badgeEs: "Proyecto real",
    badgeEn: "Real Deployment",
    isRealPhoto: true,
    titleEs: "Módulo Comercial Ejecutivo",
    titleEn: "Executive Commercial Hub",
    subEs: "Rotulación industrial y taller móvil para Michelin",
    subEn: "Corporate branding & mobile workshop for Michelin",
  },
  {
    src: "/images/proyectos/AIFA.webp",
    altEs: "Módulo de mando operativo CAPELTON CM-17M entregado en Aeropuerto AIFA",
    altEn: "Real custom CAPELTON CM-17M command module deployed at AIFA Airport",
    badgeEs: "Proyecto real",
    badgeEn: "Real Deployment",
    isRealPhoto: true,
    titleEs: "Centro de Mando 17m (AIFA)",
    titleEn: "17m Command Center (AIFA)",
    subEs: "Unidad especial de gran escala en sitio",
    subEn: "Large-scale command unit manufactured on order",
  },
  {
    src: "/images/models/hotel12x60/planta_3d_distribucion_2027.webp",
    altEs: "Propuesta conceptual de distribución interior personalizada multi-módulo CAPELTON",
    altEn: "Conceptual architectural layout proposal for multi-unit custom build",
    badgeEs: "Propuesta conceptual",
    badgeEn: "Conceptual Proposal",
    isRealPhoto: false,
    titleEs: "Complejo Multi-Privados",
    titleEn: "Multi-Room Partitioned Complex",
    subEs: "Propuesta conceptual sobre plano de ingeniería",
    subEn: "Conceptual engineering floor plan",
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
          <div className="lg:col-span-6 space-y-5">
            <FadeIn direction="up">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-black bg-capelton-green">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>CUSTOM DESIGN · INGENIERÍA DIRECTA</span>
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-capelton-green bg-capelton-green/10 border border-capelton-green/35">
                  {t("CAPACIDAD DE FABRICACIÓN A LA MEDIDA", "BESPOKE MANUFACTURING")}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-capelton-green leading-[1.12] mb-4">
                {t(
                  "Diseñamos y fabricamos soluciones especiales de acuerdo con las necesidades de tu operación",
                  "We engineer and build bespoke modular solutions tailored to your exact operation"
                )}
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-neutral-300 font-normal leading-relaxed mb-4">
                {t(
                  "Nuestro departamento de ingeniería y planta propia en Metepec desarrollan proyectos especiales desde el plano arquitectónico hasta el montaje en campo, integrando estructura reforzada, distribución operativa e imagen corporativa.",
                  "Our in-house engineering and Metepec manufacturing plant build custom spaces from blueprint to site deployment—integrating reinforced framing, operational layouts, and corporate finishes."
                )}
              </p>

              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-capelton-green/35 mb-6">
                <span className="w-2 h-2 rounded-full bg-capelton-green shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-white">
                  {t(
                    "Ingeniería estructural directa de fábrica, configurada 100% para tus procesos.",
                    "Direct factory structural engineering configured 100% around your workflows."
                  )}
                </span>
              </div>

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
                    <span>{t("Proyecto Real Fabricado · Custom Design", "Real Custom Build · Liverpool Car Center")}</span>
                  </span>
                  <span className="text-[11px] font-mono text-neutral-300">
                    {t("Ingeniería Especial CAPELTON", "Custom Engineered")}
                  </span>
                </div>

                <div className="relative w-full h-[240px] sm:h-[310px] rounded-2xl bg-black overflow-hidden border border-white/10">
                  <Image
                    src="/images/proyectos/LIVERPOOL.webp"
                    alt={t(
                      "Fotografía real de edificio modular especial fabricado por CAPELTON para Liverpool Car Center",
                      "Real photograph of a custom CAPELTON modular complex built for Liverpool Car Center"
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
                    "Complejo especial Liverpool Car Center (CDMX): diseño modular a la medida con ventanería panorámica, cortinas metálicas de servicio, iluminación perimetral y señalética corporativa integrada.",
                    "Liverpool Car Center special build (Mexico City): tailored multi-bay modular facility with panoramic storefront glazing, industrial roll-up doors, lighting, and integrated corporate identity."
                  )}
                </p>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* 4 Customization Pillars */}
        <FadeIn direction="up" delay={120}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {CUSTOM_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-capelton-green/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-capelton-green/15 text-capelton-green flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1.5 leading-snug">
                    {language === "en" ? pillar.titleEn : pillar.titleEs}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {language === "en" ? pillar.descEn : pillar.descEs}
                  </p>
                </div>
              );
            })}
          </div>
        </FadeIn>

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
                  <span
                    className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                      item.isRealPhoto
                        ? "bg-capelton-green/85 text-white border-capelton-green"
                        : "bg-black/75 text-neutral-200 border-white/20"
                    }`}
                  >
                    {item.isRealPhoto ? (
                      <Camera className="w-3 h-3" />
                    ) : (
                      <Box className="w-3 h-3 text-capelton-green" />
                    )}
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
