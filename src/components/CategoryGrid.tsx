"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";

interface CatalogCategoryItem {
  id: string;
  nameEs: string;
  nameEn: string;
  taglineEs: string;
  taglineEn: string;
  image: string;
  altEs: string;
  altEn: string;
  isRealPhoto: boolean;
}

const CATALOG_CATEGORIES: CatalogCategoryItem[] = [
  {
    id: "oficinas",
    nameEs: "OFICINAS MÓVILES",
    nameEn: "MOBILE OFFICES",
    taglineEs: "Tu espacio de trabajo, donde lo necesites.",
    taglineEn: "Your workspace, wherever your operation goes.",
    image: "/images/proyectos/AIFA-720w.webp",
    altEs: "Oficina móvil CAPELTON instalada en operación en el aeropuerto AIFA",
    altEn: "Real CAPELTON mobile office deployed at AIFA airfield",
    isRealPhoto: true,
  },
  {
    id: "casetas",
    nameEs: "CASETAS",
    nameEn: "PORTABLE BOOTHS",
    taglineEs: "Control y supervisión en sitio.",
    taglineEn: "On-site access control and security.",
    image: "/images/unidades-reales/caseta-exterior-planta-720w.webp",
    altEs: "Fotografía real de caseta móvil de vigilancia CAPELTON fabricada en planta",
    altEn: "Real photograph of CAPELTON portable guard booth built at our plant",
    isRealPhoto: true,
  },
  {
    id: "dormitorios",
    nameEs: "DORMITORIOS",
    nameEn: "CREW QUARTERS",
    taglineEs: "Espacios de descanso para tu equipo.",
    taglineEn: "Comfortable rest quarters for your crew.",
    image: "/images/unidades-reales/dormitorio-literas-clima-720w.webp",
    altEs: "Fotografía real interior de dormitorio móvil CAPELTON equipado con literas y clima",
    altEn: "Real interior photograph of CAPELTON crew dormitory with bunks and HVAC",
    isRealPhoto: true,
  },
  {
    id: "sanitarios",
    nameEs: "SANITARIOS",
    nameEn: "RESTROOM UNITS",
    taglineEs: "Servicios sanitarios donde tu operación los necesita.",
    taglineEn: "Restroom facilities wherever work happens.",
    image: "/images/unidades-reales/sanitario-remolque-exterior-720w.webp",
    altEs: "Fotografía real de remolque sanitario móvil CAPELTON de doble acceso",
    altEn: "Real photograph of CAPELTON dual-stall towable restroom trailer",
    isRealPhoto: true,
  },
  {
    id: "comedores",
    nameEs: "COMEDORES",
    nameEn: "DINING UNITS",
    taglineEs: "Áreas prácticas para alimentación en campo.",
    taglineEn: "Practical dining spaces built for the field.",
    image: "/images/unidades-reales/cocina-industrial-acero-720w.webp",
    altEs: "Fotografía real de cocina y comedor móvil industrial CAPELTON en acero inoxidable",
    altEn: "Real photograph of CAPELTON stainless steel industrial mobile kitchen",
    isRealPhoto: true,
  },
  {
    id: "contenedores",
    nameEs: "MINIBODEGAS",
    nameEn: "STORAGE UNITS",
    taglineEs: "Resguardo seguro de herramienta y equipo.",
    taglineEn: "Secure storage for tools and equipment.",
    image: "/images/unidades-reales/minibodega-interior-led-720w.webp",
    altEs: "Fotografía real interior de minibodega móvil CAPELTON con muro metálico y luz LED",
    altEn: "Real interior photograph of CAPELTON mobile steel storage unit with LED lighting",
    isRealPhoto: true,
  },
  {
    id: "consultorios",
    nameEs: "CONSULTORIOS",
    nameEn: "MOBILE MEDICAL UNITS",
    taglineEs: "Atención médica equipada en sitio.",
    taglineEn: "Equipped on-site medical care units.",
    image: "/images/proyectos/MASTO-720w.webp",
    altEs: "Unidad móvil médica y consultorio CAPELTON remolcada en campo",
    altEn: "Real CAPELTON mobile medical trailer deployed in the field",
    isRealPhoto: true,
  },
  {
    id: "edificios-modulares",
    nameEs: "EDIFICIOS MODULARES",
    nameEn: "MODULAR BUILDINGS",
    taglineEs: "Complejos amplios ensamblados a tu proyecto.",
    taglineEn: "Multi-unit complexes built to your scale.",
    image: "/images/proyectos/modular-complejo-720w.webp",
    altEs: "Fotografía real de complejo modular CAPELTON multi-módulo instalado en campo",
    altEn: "Real photograph of CAPELTON multi-module complex installed on site",
    isRealPhoto: true,
  },
];

export default function CategoryGrid() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const cmsGrid = data.categoryGrid;

  const categories = CATALOG_CATEGORIES.map((cat) => {
    const cmsMatch = cmsGrid?.categories?.find((c) => c.id === cat.id);
    const resolvedImage = cmsMatch?.image || cat.image;
    return {
      ...cat,
      nameEs: cat.nameEs,
      nameEn: cmsMatch?.nameEn ? cmsMatch.nameEn.toUpperCase() : cat.nameEn,
      taglineEs: cmsMatch?.tagline || cat.taglineEs,
      taglineEn: cmsMatch?.taglineEn || cat.taglineEn,
      image: resolvedImage,
      // Flag whether current asset is a real field photograph or studio 3D render
      isRealPhoto:
        cat.isRealPhoto ||
        resolvedImage.includes("/images/proyectos/") ||
        resolvedImage.includes("/images/unidades-reales/"),
    };
  });

  return (
    <section
      id="catalogo"
      className="relative py-16 sm:py-24 bg-white text-[#1d1d1f] scroll-mt-24"
    >
      <span id="categorias" className="absolute -top-24 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-capelton-green block mb-2.5">
              {t("LÍNEAS DE FABRICACIÓN", "MANUFACTURING LINES")}
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111827] uppercase leading-[1.08] mb-3.5">
              {t("CATÁLOGO DE PRODUCTOS", "PRODUCT CATALOG")}
            </h2>
            <p className="text-sm sm:text-base text-[#515154] font-normal leading-relaxed">
              {t(
                "Oficinas móviles, casetas y soluciones modulares diseñadas para operar desde el primer día en cualquier frente de trabajo.",
                "Mobile offices, booths, and modular workspaces engineered to operate from day one across any project site."
              )}
            </p>
          </div>
        </FadeIn>

        {/* Uniform 8-Category Photographic Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((cat, idx) => (
            <FadeIn key={cat.id} delay={idx * 45} direction="up">
              <Link
                href={`/categorias/${cat.id}`}
                id={`cat-${cat.id}`}
                className="group block rounded-2xl sm:rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-capelton-green focus-visible:ring-offset-2"
              >
                <article
                  className={`relative h-[245px] sm:h-[285px] lg:h-[300px] w-full rounded-2xl sm:rounded-[22px] overflow-hidden border border-black/10 shadow-[0_10px_28px_rgba(17,24,39,0.08)] group-hover:shadow-[0_18px_42px_rgba(17,24,39,0.16)] group-hover:border-capelton-green/60 transition-all duration-300 ${
                    cat.isRealPhoto ? "bg-[#111827]" : "bg-[#e5e9ee]"
                  }`}
                >
                  {/* Full Product Photography / Architectural Surface */}
                  <Image
                    src={cat.image}
                    alt={language === "en" ? cat.altEn : cat.altEs}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 23vw"
                    className={`transition-transform duration-500 motion-safe:group-hover:scale-105 ${
                      cat.isRealPhoto
                        ? "object-cover object-center"
                        : "object-contain scale-[1.08] px-3 pt-2 pb-12 -translate-y-2 mix-blend-multiply"
                    }`}
                  />

                  {/* Contrast Scrims: Top (Category Title) & Bottom (Operational Copy + CTA) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[42%]"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(9, 13, 18, 0.90) 0%, rgba(9, 13, 18, 0.56) 62%, rgba(9, 13, 18, 0) 100%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%]"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(9, 13, 18, 0.96) 0%, rgba(9, 13, 18, 0.88) 46%, rgba(9, 13, 18, 0.52) 76%, rgba(9, 13, 18, 0) 100%)",
                    }}
                  />

                  {/* Subtle Inner Highlight Border */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-[22px] ring-1 ring-inset ring-white/15 group-hover:ring-capelton-green/50 transition-colors duration-300"
                  />

                  {/* Top-Left Category Title in Uppercase */}
                  <div className="absolute top-4 left-4 right-4 z-10 pointer-events-none">
                    <span className="block w-7 h-1 rounded-full bg-capelton-green mb-2" />
                    <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-wide text-white leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
                      {language === "en" ? cat.nameEn : cat.nameEs}
                    </h3>
                  </div>

                  {/* Bottom-Right Operational Copy & Visible Ver Modelos CTA */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col items-end text-right pointer-events-none">
                    <p className="text-xs sm:text-[13px] font-medium text-white/95 leading-snug max-w-[92%] mb-2.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                      {language === "en" ? cat.taglineEn : cat.taglineEs}
                    </p>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-capelton-green group-hover:bg-capelton-darkgreen text-white text-xs font-bold tracking-wide shadow-md transition-colors duration-200">
                      <span>{t("Ver modelos", "View models")}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
