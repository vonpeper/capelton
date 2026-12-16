"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  Shield,
  Bed,
  Bath,
  Utensils,
  Box,
  Warehouse,
  HeartPulse,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SciFiHeading from "@/components/SciFiHeading";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";

interface BentoCategory {
  id: string;
  name: string;
  nameEn: string;
  badge: string;
  badgeEn: string;
  tagline: string;
  taglineEn: string;
  modelsLabel: string;
  modelsLabelEn: string;
  image: string;
  hoverImage: string;
  hoverObjectPosition?: string;
  gridSpan: string;
  icon: React.ReactNode;
}

function toThumbUrl(url: string): string {
  if (!url) return url;
  if (url.includes("-thumb.") || url.includes("-mobile.") || url.includes("-720w.")) {
    return url;
  }
  return url.replace(/(\.webp)(\?.*)?$/, "-thumb$1$2");
}

const bentoCategories: BentoCategory[] = [
  {
    id: "oficinas",
    name: "Oficinas Móviles",
    nameEn: "Mobile Offices",
    badge: "Línea Insignia",
    badgeEn: "Flagship Line",
    tagline:
      "Oficinas móviles diseñadas para adaptarse a tu proyecto y entorno, combinando comodidad, funcionalidad y acabados ejecutivos.",
    taglineEn:
      "Mobile offices engineered to adapt to your project and environment, combining comfort, functionality, and executive finishes.",
    modelsLabel: "8 modelos",
    modelsLabelEn: "CM-6M & CM-8M",
    image: "/images/models/cm10m-thumb.webp?v=2027",
    hoverImage: "/images/proyectos/cfe-campamento-hd-720w.webp",
    hoverObjectPosition: "object-[center_64%]",
    gridSpan: "col-span-1 sm:col-span-2 lg:col-span-2",
    icon: <Building2 className="w-5 h-5 text-capelton-green" />,
  },
  {
    id: "casetas",
    name: "Casetas",
    nameEn: "Portable Booths",
    badge: "Control de Acceso",
    badgeEn: "Access Control",
    tagline:
      "Casetas móviles de vigilancia y control perimetral equipadas con visibilidad panorámica, climatización e iluminación eficiente.",
    taglineEn:
      "Portable security and perimeter control booths equipped with panoramic visibility, climate control, and efficient lighting.",
    modelsLabel: "2 modelos",
    modelsLabelEn: "CMVC-6M2",
    image: "/images/models/cmv6m2-thumb.webp?v=2027",
    hoverImage: "/images/unidades-reales/caseta-exterior-lateral-720w.webp",
    hoverObjectPosition: "object-center",
    gridSpan: "col-span-1 lg:col-span-1",
    icon: <Shield className="w-5 h-5 text-capelton-green" />,
  },
  {
    id: "dormitorios",
    name: "Dormitorios Móviles",
    nameEn: "Crew Quarters",
    badge: "Campamentos",
    badgeEn: "Workforce Housing",
    tagline:
      "Comodidad y funcionalidad en un solo espacio: diseñados para que tu equipo recupere energía y descanse en campo.",
    taglineEn:
      "Comfort and functionality in one space: engineered for crew rest, recovery, and optimal jobsite living.",
    modelsLabel: "7 modelos",
    modelsLabelEn: "Custom Engineered",
    image: "/images/models/cmd12m-thumb.webp?v=2027",
    hoverImage: "/images/unidades-reales/dormitorio-pasillo-campamento-720w.webp",
    hoverObjectPosition: "object-[center_58%]",
    gridSpan: "col-span-1 lg:col-span-1",
    icon: <Bed className="w-5 h-5 text-capelton-green" />,
  },
  {
    id: "sanitarios",
    name: "Sanitarios Móviles",
    nameEn: "Restroom Units",
    badge: "Higiene en Obra",
    badgeEn: "Site Hygiene",
    tagline:
      "Espacios de higiene listos para ser trasladados, instalados y operados de inmediato en cualquier frente de trabajo.",
    taglineEn:
      "Hygiene facilities ready for transport, installation, and immediate operation across any active project.",
    modelsLabel: "3 modelos",
    modelsLabelEn: "Custom Engineered",
    image: "/images/models/cms10m-thumb.webp?v=2027",
    hoverImage: "/images/unidades-reales/sanitario-patio-operacion-720w.webp",
    hoverObjectPosition: "object-[42%_center]",
    gridSpan: "col-span-1 lg:col-span-1",
    icon: <Bath className="w-5 h-5 text-capelton-green" />,
  },
  {
    id: "comedores",
    name: "Comedores Móviles",
    nameEn: "Dining Units",
    badge: "Servicio y Alimentos",
    badgeEn: "Dining & Food Service",
    tagline:
      "Donde el trabajo se mueve, también lo hace el comedor: espacios higiénicos, cómodos y hechos para durar.",
    taglineEn:
      "Where work moves, dining follows: hygienic, comfortable spaces built for durable long-term performance.",
    modelsLabel: "3 modelos",
    modelsLabelEn: "Custom Engineered",
    image: "/images/models/cmk8m-thumb.webp?v=2027",
    hoverImage: "/images/unidades-reales/cocina-industrial-acero-720w.webp",
    hoverObjectPosition: "object-[58%_55%]",
    gridSpan: "col-span-1 lg:col-span-1",
    icon: <Utensils className="w-5 h-5 text-capelton-green" />,
  },
  {
    id: "contenedores",
    name: "Minibodegas",
    nameEn: "Storage Units",
    badge: "Resguardo en Sitio",
    badgeEn: "On-Site Storage",
    tagline:
      "Módulos que combinan versatilidad, resistencia y seguridad, listos para resguardo de herramienta y maquinaria en sitio.",
    taglineEn:
      "Heavy-duty secure modules combining versatility, strength, and protection for jobsite equipment and materials.",
    modelsLabel: "3 modelos",
    modelsLabelEn: "Custom Engineered",
    image: "/images/categoria-almacenes-thumb.webp?v=2027",
    hoverImage: "/images/unidades-reales/minibodega-interior-led-720w.webp",
    hoverObjectPosition: "object-center",
    gridSpan: "col-span-1 lg:col-span-1",
    icon: <Box className="w-5 h-5 text-capelton-green" />,
  },
  {
    id: "consultorios",
    name: "Consultorios Móviles",
    nameEn: "Mobile Medical Units",
    badge: "Salud Ocupacional",
    badgeEn: "Occupational Health",
    tagline:
      "Atención médica en campo con tecnología, diseño funcional, materiales asépticos y versatilidad eficiente.",
    taglineEn:
      "On-site occupational healthcare units featuring certified medical finishes, technology, and field agility.",
    modelsLabel: "4 modelos",
    modelsLabelEn: "Custom Engineered",
    image: "/images/models/cm4m-thumb.webp?v=2027",
    hoverImage: "/images/proyectos/MASTO-720w.webp",
    hoverObjectPosition: "object-[28%_55%]",
    gridSpan: "col-span-1 lg:col-span-1",
    icon: <HeartPulse className="w-5 h-5 text-capelton-green" />,
  },
  {
    id: "edificios-modulares",
    name: "Edificios Modulares",
    nameEn: "Modular Buildings",
    badge: "Multi-Módulo",
    badgeEn: "Multi-Unit Complexes",
    tagline:
      "Espacios modulares ensamblando dos o más equipos para crear áreas más amplias y funcionales adaptadas a tu proyecto.",
    taglineEn:
      "Multi-unit modular assemblies engineered to create expansive, functional complexes tailored to your project.",
    modelsLabel: "A la medida",
    modelsLabelEn: "Engineered to Order",
    image: "/images/models/hotel12x60-thumb.webp?v=2027",
    hoverImage: "/images/proyectos/modular-complejo-720w.webp",
    hoverObjectPosition: "object-[center_64%]",
    gridSpan: "col-span-1 sm:col-span-2 lg:col-span-2 lg:col-start-2",
    icon: <Warehouse className="w-5 h-5 text-capelton-green" />,
  },
];

export default function CategoryGrid() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const cmsGrid = data.categoryGrid;
  const cmsCats = cmsGrid?.categories || [];

  // Merge CMS category modifications (custom images, titles, badges, taglines)
  const sourceBentoCategories = bentoCategories;
  const activeBentoCategories = sourceBentoCategories.map((bento) => {
    const cmsMatch = cmsCats.find((c) => c.id === bento.id);
    if (!cmsMatch) return bento;
    return {
      ...bento,
      image: cmsMatch.image || bento.image,
      name: cmsMatch.name || bento.name,
      nameEn: cmsMatch.nameEn || bento.nameEn,
      badge: cmsMatch.badge || bento.badge,
      badgeEn: cmsMatch.badgeEn || bento.badgeEn,
      tagline: cmsMatch.tagline || bento.tagline,
      taglineEn: cmsMatch.taglineEn || bento.taglineEn,
    };
  });

  return (
    <section id="catalogo" className="relative py-24 sm:py-32 bg-white text-[#1d1d1f] scroll-mt-24">
      <span id="categorias" className="absolute -top-24 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with FadeIn */}
        <FadeIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs sm:text-sm font-semibold text-capelton-green uppercase tracking-wider block mb-2">
              {language === "en" ? cmsGrid?.eyebrowEn || "MOBILE SOLUTIONS" : cmsGrid?.eyebrow || "SOLUCIONES MÓVILES"}
            </span>
            <SciFiHeading
              text={language === "en"
                ? cmsGrid?.headingEn || "Mobile solutions for every operation."
                : cmsGrid?.heading || "Soluciones móviles para cada operación."}
              as="h2"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1] mb-3"
              showLaser={false}
              showHudTag={false}
              duration={700}
            />
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              {language === "en"
                ? cmsGrid?.subtitleEn || "From portable security booths and certified mobile offices to multi-unit modular complexes and custom-engineered structures."
                : cmsGrid?.subtitle || "Desde casetas individuales y oficinas ejecutivas hasta campamentos habitacionales y comedores industriales."}
            </p>
          </div>
        </FadeIn>

        {/* Bento Grid with Allusive Imagery in Transparency */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {activeBentoCategories.map((cat, index) => {
            const displayName = language === "en" && cat.nameEn ? cat.nameEn : cat.name;
            const displayBadge = language === "en" && cat.badgeEn ? cat.badgeEn : cat.badge;
            const displayTagline = language === "en" && cat.taglineEn ? cat.taglineEn : cat.tagline;
            const displayModels = language === "en" && cat.modelsLabelEn ? cat.modelsLabelEn : cat.modelsLabel;
            const cardHref = `/categorias/${cat.id}`;

            return (
              <FadeIn
                key={cat.id}
                delay={index * 60}
                direction="up"
                className={cat.gridSpan}
              >
                <Link
                  href={cardHref}
                  id={`cat-${cat.id}`}
                  className="group relative h-[320px] sm:h-[340px] w-full rounded-[28px] sm:rounded-[32px] p-7 sm:p-8 flex flex-col justify-between overflow-hidden bg-[#f5f5f7] hover:bg-[#f5f5f7] border border-black/[0.04] hover:border-black/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-500 block select-none scroll-mt-28 target:ring-2 target:ring-capelton-green target:ring-offset-4"
                >
                  {/* Background Layer: 3D Render Silhouette at Rest -> Real Unit Photo in Light Grey Transparency on Hover */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[28px] sm:rounded-[32px]">
                    <div className="absolute -right-4 sm:right-0 -bottom-4 sm:bottom-0 w-[68%] sm:w-[62%] h-[74%] sm:h-[68%] transition-opacity duration-500 group-hover:opacity-0">
                      <Image
                        src={toThumbUrl(cat.image)}
                        alt={displayName}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 200px"
                        className="object-contain object-bottom-right opacity-20 group-hover:opacity-0 group-hover:scale-105 transition-all duration-500 ease-out filter contrast-110 drop-shadow-[0_12px_24px_rgba(0,0,0,0.06)]"
                      />
                    </div>
                    {/* Subtle Light Grey Scrim at Rest */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#f5f5f7]/95 via-[#f5f5f7]/65 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500" />

                    {/* Real Unit Photo revealed on Hover with higher clarity and centered framing */}
                    <Image
                      src={cat.hoverImage}
                      alt={`${displayName} CAPELTON`}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                      className={`object-cover ${cat.hoverObjectPosition ?? "object-center"} opacity-0 group-hover:opacity-75 scale-105 group-hover:scale-100 transition-all duration-500 ease-out`}
                    />
                    {/* Balanced Light Grey Translucent Scrim: keeps top text crisp while letting the photo stand out */}
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(245,245,247,0.92)_0%,rgba(245,245,247,0.72)_48%,rgba(245,245,247,0.20)_74%,rgba(245,245,247,0.38)_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Foreground Card Content */}
                  <div className="relative z-10">
                    {/* Top Bar with Icon and Badge */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm border border-black/5 group-hover:scale-105 transition-transform duration-300">
                        {cat.icon}
                      </div>
                      <span className="text-[11px] font-semibold tracking-wide text-[#86868b] group-hover:text-[#1d1d1f] bg-white/80 group-hover:bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full border border-black/5 transition-colors duration-300">
                        {displayBadge}
                      </span>
                    </div>

                    {/* Title and Tagline */}
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1d1d1f] group-hover:text-black transition-colors duration-300 mb-2">
                      {displayName}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6e6e73] group-hover:text-[#3a3a3f] font-normal leading-relaxed line-clamp-3 transition-colors duration-300">
                      {displayTagline}
                    </p>
                  </div>

                  {/* Bottom Model Count and Apple Action Arrow */}
                  <div className="relative z-10 pt-4 flex items-center justify-between text-xs font-semibold text-[#86868b] group-hover:text-black transition-colors duration-300">
                    <span className="text-xs font-medium text-[#86868b] group-hover:text-[#1d1d1f] group-hover:bg-white/85 group-hover:backdrop-blur-sm group-hover:px-2.5 group-hover:py-1 group-hover:rounded-full group-hover:border group-hover:border-black/5 transition-all duration-300">
                      {displayModels}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/90 group-hover:bg-capelton-green group-hover:text-white text-black flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-105">
                      <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
