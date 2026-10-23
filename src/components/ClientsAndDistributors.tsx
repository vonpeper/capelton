"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, MapPin, X, MessageCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";

const verifiedClientLogos = [
  { name: "CFE", src: "/images/clients/Logo_CFE-1.svg" },
  { name: "SEMAR", src: "/images/clients/Logo_Semar-1.svg" },
  { name: "Tren Maya", src: "/images/clients/Logo_TrenMaya-1.png" },
  { name: "Liverpool", src: "/images/clients/Logo_Liverpool-1.png" },
  { name: "Michelin", src: "/images/clients/Logo_Michelin-1.png" },
  { name: "Bayer", src: "/images/clients/Logo_Bayer-1.png" },
  { name: "Cemex", src: "/images/clients/Logo_Cemex-1.png" },
  { name: "Bosch", src: "/images/clients/Logo_Bosch-1.png" },
  { name: "ICA Fluor", src: "/images/clients/Logo_IcaFluor-1.png" },
  { name: "Engie", src: "/images/clients/Logo_Engie-1.png" },
  { name: "Poder Judicial", src: "/images/clients/Logo_PoderJudicial-1.png" },
  { name: "Steren", src: "/images/clients/Logo_Steren-1.png" },
];

const usClientLogos = [
  { name: "Bayer", src: "/images/clients/Logo_Bayer-1.png" },
  { name: "Bosch", src: "/images/clients/Logo_Bosch-1.png" },
  { name: "Cemex", src: "/images/clients/Logo_Cemex-1.png" },
  { name: "Engie", src: "/images/clients/Logo_Engie-1.png" },
  { name: "Fujita", src: "/images/clients/Logo_Fujita-1.svg" },
  { name: "ICA Fluor", src: "/images/clients/Logo_IcaFluor-1.png" },
  { name: "Liverpool", src: "/images/clients/Logo_Liverpool-1.png" },
  { name: "Marriott", src: "/images/clients/Logo_Marriott-1.svg" },
  { name: "Michelin", src: "/images/clients/Logo_Michelin-1.png" },
  { name: "New Fortress Energy", src: "/images/clients/Logo_NewFortress-1.svg" },
  { name: "Nissan", src: "/images/clients/Logo_Nissan-1.svg" },
  { name: "Steren", src: "/images/clients/Logo_Steren-1.png" },
  { name: "Toyota", src: "/images/clients/Logo_Toyota-1.svg" },
];

const projects = [
  {
    title: "Campamento CFE",
    titleEn: "CFE Base Camp",
    location: "Presa Peñitas, Chis.",
    locationEn: "Peñitas Dam, Chiapas",
    category: "Complejo Habitacional & Cocina",
    categoryEn: "Housing Complex & Kitchen",
    image: "/images/proyectos/CFE.webp",
    brief: "Módulos de dormitorio masivo y cocina industrial para cuadrillas de mantenimiento hidroeléctrico.",
    briefEn: "High-capacity sleeper modules and industrial kitchen unit for hydroelectric maintenance crews.",
    need: "Alojamiento y servicios de alimentación para cuadrillas técnicas en sitio remoto de alta exigencia.",
    needEn: "Housing and dining facilities for technical crews deployed at a demanding remote worksite.",
    solution: "Módulos habitacionales CM con aislamiento térmico y unidad de cocina industrial equipada.",
    solutionEn: "Insulated CM sleeper modules combined with fully equipped industrial kitchen unit.",
  },
  {
    title: "SEMAR • Secretaría de Marina",
    titleEn: "Mexican Navy (SEMAR)",
    location: "Aeropuerto AIFA, Edo. Méx.",
    locationEn: "AIFA International Airport, Mexico",
    category: "Mando Operativo CM-17M",
    categoryEn: "Operational Command CM-17M",
    image: "/images/proyectos/AIFA.webp",
    brief: "Espacio insignia de 17 metros para oficinas de supervisión y centro de control estratégico en sitio.",
    briefEn: "17-meter flagship unit for on-site executive supervision and strategic airfield command.",
    need: "Centro de supervisión y coordinación operativa de gran escala durante trabajos de despliegue.",
    needEn: "Large-scale on-site supervision and command center during strategic airfield deployment.",
    solution: "Oficina móvil insignia CM-17M de 17 metros con áreas privadas de mando y sala de juntas.",
    solutionEn: "Flagship 17-meter CM-17M mobile office with private command quarters and conference room.",
  },
  {
    title: "Michelin Car Center",
    titleEn: "Michelin Car Center",
    location: "Polanco, CDMX",
    locationEn: "Polanco, Mexico City",
    category: "Comercial & Módulo de Atención",
    categoryEn: "Commercial & Mobile Workshop",
    image: "/images/proyectos/MICHELIN.webp",
    brief: "Módulo de atención corporativa y recepción de clientes con acabados ejecutivos de rápida instalación.",
    briefEn: "Corporate customer service and reception unit with executive finishes deployed rapidly.",
    need: "Punto de atención al cliente y ventas de rápida instalación sin obra civil permanente.",
    needEn: "Customer service and retail consultation point deployed rapidly without permanent civil construction.",
    solution: "Módulo ejecutivo CM-6M climatizado con piso SPC, ventanería panorámica y acabados corporativos.",
    solutionEn: "Executive climate-controlled CM-6M unit with SPC flooring, panoramic windows, and corporate finish.",
  },
  {
    title: "Liverpool Car Center",
    titleEn: "Liverpool Car Center",
    location: "Polanco, CDMX",
    locationEn: "Polanco, Mexico City",
    category: "Logística y Servicio",
    categoryEn: "Logistics & Service",
    image: "/images/proyectos/LIVERPOOL.webp",
    brief: "Espacio climatizado de rápida instalación para control administrativo y servicios técnicos automotrices.",
    briefEn: "Rapid-installation climate-controlled office for fleet management and automotive technical services.",
    need: "Espacio técnico de control operativo contiguo a zona de maniobra de servicio.",
    needEn: "Technical operations office positioned directly adjacent to busy vehicle service bays.",
    solution: "Módulo móvil reforzado con distribución adaptada para supervisión y entrega de unidades.",
    solutionEn: "Heavy-duty mobile workspace configured for site supervision and client vehicle handovers.",
  },
  {
    title: "Juzgado Itinerante",
    titleEn: "Itinerant Courtroom",
    location: "Toluca, Edo. Méx.",
    locationEn: "Toluca, State of Mexico",
    category: "Poder Judicial",
    categoryEn: "Judicial Branch",
    image: "/images/proyectos/JURADO.webp",
    brief: "Oficina móvil adaptada para impartición de justicia y audiencias periciales en campo.",
    briefEn: "Mobile office adapted for judicial proceedings and on-site expert hearings.",
    need: "Módulo digno y climatizado para atención ciudadana y audiencias periciales foráneas.",
    needEn: "Dignified, climate-controlled space for public hearings and itinerant court proceedings.",
    solution: "Unidad CM-10M con doble privado, aislamiento termoacústico y cableado estructurado.",
    solutionEn: "CM-10M mobile office with private hearing rooms, thermo-acoustic insulation, and data cabling.",
  },
  {
    title: "Unidad Médica Comunitaria",
    titleEn: "Community Health Clinic",
    location: "Tlalnepantla, Edo. Méx.",
    locationEn: "Tlalnepantla, State of Mexico",
    category: "Salud Comunitaria",
    categoryEn: "Community Health",
    image: "/images/proyectos/MASTO.webp",
    brief: "Clínica móvil con acabados sanitarios y aire acondicionado para brigadas de salud preventiva.",
    briefEn: "Mobile clinic with sanitary finishes and high-efficiency climate control for preventive health brigades.",
    need: "Consultorio móvil de diagnóstico preventivo con condiciones sanitarias certificables.",
    needEn: "Preventive health screening mobile clinic adhering to certifiable sanitation protocols.",
    solution: "Módulo de salud con superficies lavables antibacterianas, aire acondicionado y área de auscultación.",
    solutionEn: "Mobile healthcare unit with washable antimicrobial surfaces, Minisplit HVAC, and clinical examination space.",
  },
];

const usCorporateProjects = [
  {
    title: "Michelin Car Center",
    titleEn: "Michelin Car Center",
    location: "Polanco, CDMX",
    locationEn: "Polanco, Mexico City",
    category: "Comercial & Módulo de Atención",
    categoryEn: "Commercial & Mobile Workshop",
    image: "/images/proyectos/MICHELIN.webp",
    brief: "Módulo de atención corporativa y recepción de clientes con acabados ejecutivos de rápida instalación.",
    briefEn: "Corporate customer service and reception unit with executive finishes deployed rapidly.",
    need: "Punto de atención al cliente y ventas de rápida instalación sin obra civil permanente.",
    needEn: "Customer service and retail consultation point deployed rapidly without permanent civil construction.",
    solution: "Módulo ejecutivo CM-6M climatizado con piso SPC, ventanería panorámica y acabados corporativos.",
    solutionEn: "Executive climate-controlled CM-6M unit with SPC flooring, panoramic windows, and corporate finish.",
  },
  {
    title: "Liverpool Car Center",
    titleEn: "Liverpool Car Center",
    location: "Polanco, CDMX",
    locationEn: "Polanco, Mexico City",
    category: "Logística y Servicio",
    categoryEn: "Logistics & Service",
    image: "/images/proyectos/LIVERPOOL.webp",
    brief: "Espacio climatizado de rápida instalación para control administrativo y servicios técnicos automotrices.",
    briefEn: "Rapid-installation climate-controlled office for fleet management and automotive technical services.",
    need: "Espacio técnico de control operativo contiguo a zona de maniobra de servicio.",
    needEn: "Technical operations office positioned directly adjacent to busy vehicle service bays.",
    solution: "Módulo móvil reforzado con distribución adaptada para supervisión y entrega de unidades.",
    solutionEn: "Heavy-duty mobile workspace configured for site supervision and client vehicle handovers.",
  },
  {
    title: "Fujita Engineering Campus",
    titleEn: "Fujita Engineering Campus",
    location: "Corredor Industrial Bajío",
    locationEn: "Bajío Industrial Corridor",
    category: "Ingeniería & Supervisión",
    categoryEn: "Engineering & Site Supervision",
    image: "/images/proyectos/oficinas-campo-real.png",
    brief: "Módulos de supervisión técnica en sitio para coordinación de contratistas y dirección de obra civil.",
    briefEn: "Field engineering mobile offices for civil engineering coordination and contractor supervision.",
    need: "Oficinas técnicas climatizadas de rápida implementación para frentes de obra industrial.",
    needEn: "Turnkey climate-controlled offices deployed rapidly for heavy industrial worksites.",
    solution: "Módulos móviles CM aislados termoacústicamente con estaciones ejecutivas de trabajo.",
    solutionEn: "Insulated CM mobile offices with executive workstations and conference setups.",
  },
  {
    title: "Bosch Assembly Facility",
    titleEn: "Bosch Industrial Facility",
    location: "Parque Industrial Toluca",
    locationEn: "Toluca Industrial Park",
    category: "Control de Calidad & Residencia",
    categoryEn: "Quality Control & Field Management",
    image: "/images/proyectos/entrega-cliente-real.jpg",
    brief: "Módulo de supervisión de calidad y residencia técnica instalado a pie de planta.",
    briefEn: "Administrative and quality control module installed on-site for technical plant operations.",
    need: "Espacio técnico con aislamiento termoacústico y aire acondicionado contiguo a líneas de manufactura.",
    needEn: "Direct on-site engineering supervision with high-grade thermal insulation and climate control.",
    solution: "Unidades móviles Capelton con cableado estructurado y acabados de uso rudo.",
    solutionEn: "Capelton mobile workspaces equipped with structured cabling and industrial-grade finishes.",
  },
];

type ProjectItem = (typeof projects)[0];

export default function ClientsAndDistributors() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const cmsProjectsSection = data.projectsSection;
  const cmsProjects = cmsProjectsSection?.projects || [];

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Merge CMS project modifications if any exist
  const baseProjects = projects;
  const activeProjects: ProjectItem[] = baseProjects.map((p, idx) => {
    const cmsMatch = cmsProjects[idx];
    if (!cmsMatch) return p;
    return {
      ...p,
      title: cmsMatch.title || p.title,
      titleEn: cmsMatch.titleEn || p.titleEn,
      location: cmsMatch.location || p.location,
      locationEn: (cmsMatch as any).locationEn || p.locationEn || cmsMatch.location || p.location,
      category: cmsMatch.category || p.category,
      categoryEn: cmsMatch.categoryEn || p.categoryEn,
      image: cmsMatch.image || p.image,
      need: (cmsMatch as any).need || p.need,
      needEn: (cmsMatch as any).needEn || p.needEn,
      solution: (cmsMatch as any).solution || p.solution,
      solutionEn: (cmsMatch as any).solutionEn || p.solutionEn,
      brief: (cmsMatch as any).description || p.brief,
      briefEn: (cmsMatch as any).descriptionEn || p.briefEn,
    };
  });

  return (
    <section id="clientes" className="py-20 sm:py-28 bg-white text-[#1d1d1f] relative overflow-hidden">
      {/* Ambient Breathing Radial Pulse in Capelton Green */}
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-r from-capelton-green/8 via-capelton-green/3 to-transparent rounded-full blur-[140px] pointer-events-none animate-pulse duration-[7000ms]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 1. SECCIÓN CLIENTES (Carrusel automático en verde tenue, sin aspecto de botón) */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs sm:text-sm font-semibold text-capelton-green uppercase tracking-wider block mb-2">
              {t("EMPRESAS E INSTITUCIONES", "COMPANIES & INSTITUTIONS")}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1]">
              {t(
                "Clientes que confían en Capelton.",
                "Clients Who Trust Capelton Workspaces."
              )}
            </h2>
          </div>
        </FadeIn>

        {/* Carrusel automático continuo: logotipos en verde tenue sin apariencia de botón */}
        <FadeIn direction="up" delay={80}>
          <div className="relative w-full overflow-hidden py-8 mb-24">
            {/* Fade Masks Left and Right */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="animate-marquee flex items-center">
              {(() => {
                const clientLogosToDisplay = verifiedClientLogos;
                return [...clientLogosToDisplay, ...clientLogosToDisplay].map((client, idx) => (
                  <div
                    key={idx}
                    className="relative w-36 sm:w-44 h-12 sm:h-14 shrink-0 mx-7 sm:mx-12 flex items-center justify-center select-none"
                  >
                    <Image
                      src={client.src}
                      alt={client.name}
                      fill
                      sizes="200px"
                      className="object-contain"
                      style={{
                        filter:
                          "grayscale(100%) sepia(100%) hue-rotate(85deg) saturate(220%) brightness(0.75) opacity(0.6)",
                      }}
                    />
                  </div>
                ));
              })()}
            </div>
          </div>
        </FadeIn>

        {/* 2. SECCIÓN PROYECTOS (Anchor id="proyectos") */}
        <div id="proyectos" className="mb-24 scroll-mt-24">
          <FadeIn direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-capelton-green block mb-1">
                  {t("EN TERRITORIO REAL", "ON THE GROUND")}
                </span>
                <h3 className="text-3xl sm:text-4xl font-bold text-black tracking-tight leading-[1.12]">
                  {t("Proyectos entregados en campo", "Field Projects & Deliveries")}
                </h3>
                <p className="text-xs sm:text-sm text-[#6e6e73] font-normal leading-relaxed mt-2 max-w-xl">
                  {t(
                    "Espacios móviles diseñados y entregados para resolver retos operativos reales en obra civil, industria y gobierno.",
                    "Mobile workspaces engineered and deployed to solve real operational needs on jobsites, industry, and government."
                  )}
                </p>
              </div>
              <Link
                href="/nosotros"
                className="text-xs sm:text-sm font-semibold text-[#0066cc] hover:underline flex items-center gap-1 group whitespace-nowrap self-start sm:self-auto"
              >
                <span>{t("Conocer nuestra historia", "Learn our story")}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </FadeIn>

          {/* Grid de Proyectos: Imagen, Título blanco y Ubicación en texto pequeño */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeProjects.map((proj, idx) => {
              const title = language === "en" && proj.titleEn ? proj.titleEn : proj.title;
              const location = language === "en" && proj.locationEn ? proj.locationEn : proj.location;

              return (
                <FadeIn key={idx} delay={idx * 60} direction="up">
                  <div
                    onClick={() => setSelectedProject(proj)}
                    data-project-card="true"
                    className="group relative h-72 sm:h-80 md:h-96 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 select-none"
                  >
                    {/* Background Image */}
                    <Image
                      src={proj.image}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient Overlay for high-contrast white text */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 group-hover:from-black/90 transition-colors" />

                    {/* Card Content: Título blanco y ubicación en texto pequeño */}
                    <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end">
                      <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-2 group-hover:text-capelton-glow transition-colors">
                        {title}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm text-white/80 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                        <span>{location}</span>
                      </div>
                      <span className="text-[11px] font-semibold text-white/60 group-hover:text-white flex items-center gap-1 mt-3 transition-colors">
                        {t("Ver explicación breve", "View brief details")} &rarr;
                      </span>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>

        {/* 3. SECCIÓN ALIANZAS Y DISTRIBUIDORES AUTORIZADOS (Con logo oficial de VEXON) */}
        <FadeIn direction="up">
          <div id="alianzas" className="bg-[#f5f5f7] rounded-[32px] p-8 sm:p-12 border border-neutral-100 scroll-mt-24">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-3 py-1 rounded-full mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t("DISTRIBUIDORES AUTORIZADOS", "AUTHORIZED DISTRIBUTORS")}</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-black tracking-tight mb-2">
                {t("Red de distribución autorizada", "Authorized Distribution Network")}
              </h3>
              <p className="text-xs sm:text-sm text-[#6e6e73] font-normal leading-relaxed">
                {t(
                  "Puntos de atención, exhibición y entrega técnica respaldados directamente por planta Capelton.",
                  "Authorized delivery, showroom, and technical support backed directly by the Capelton manufacturing plant."
                )}
              </p>
            </div>

            {/* VEXON Authorized Distributor Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-6">
              <div className="relative w-48 h-16 shrink-0 flex items-center justify-center p-2 bg-[#fbfbfd] rounded-xl border border-black/5">
                <Image
                  src="/images/clients/logo-vexon-oficial.png"
                  alt="Distribuidor Autorizado Capelton"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="text-center sm:text-left flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide bg-capelton-green/10 text-capelton-green border border-capelton-green/25 px-3 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5 text-capelton-green" />
                    {t("Distribuidor Autorizado de Fábrica", "Authorized Factory Distributor")}
                  </span>
                </div>
                <p className="text-xs text-[#515154] leading-relaxed">
                  {t(
                    "Distribución y venta directa de fábrica de espacios móviles modulares con homologación técnica y respaldo Capelton.",
                    "Factory-direct sales and authorized distribution of engineered mobile workspaces with Capelton factory backing."
                  )}
                </p>
              </div>
            </div>

            {/* Aviso de seguridad y distribuidores autorizados */}
            <div className="mt-6 max-w-2xl mx-auto flex items-start sm:items-center gap-3 px-4 py-3 rounded-2xl bg-amber-500/[0.08] border border-amber-500/20 text-left">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
              <p className="text-[11px] sm:text-xs text-[#515154] leading-relaxed">
                <strong className="text-black font-semibold">
                  {t("Aviso importante:", "Important notice:")}{" "}
                </strong>
                {t(
                  "Para garantizar la autenticidad, certificación estructural y validez total de la garantía de fábrica, adquiera sus unidades únicamente a través de distribuidores autorizados o directamente con Capelton.",
                  "To ensure authenticity, certified engineering compliance, and full factory warranty validity, acquire your units exclusively through authorized distributors or directly with Capelton."
                )}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Modal de Explicación Breve de Proyecto al hacer Clic */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200 border border-black/5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label={t("Cerrar modal", "Close modal")}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] flex items-center justify-center text-[#1d1d1f] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Project Image */}
            <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden mb-5 bg-neutral-100">
              <Image
                src={selectedProject.image}
                alt={language === "en" && selectedProject.titleEn ? selectedProject.titleEn : selectedProject.title}
                fill
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-[11px] font-bold text-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <MapPin className="w-3 h-3 text-capelton-green" />
                <span>
                  {language === "en" && selectedProject.locationEn
                    ? selectedProject.locationEn
                    : selectedProject.location}
                </span>
              </span>
            </div>

            {/* Header info */}
            <div className="mb-4 pr-6">
              <span className="text-[11px] font-semibold text-capelton-green uppercase tracking-wider block mb-1">
                {language === "en" && selectedProject.categoryEn
                  ? selectedProject.categoryEn
                  : selectedProject.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1d1d1f] tracking-tight">
                {language === "en" && selectedProject.titleEn
                  ? selectedProject.titleEn
                  : selectedProject.title}
              </h3>
            </div>

            {/* Explicación Breve */}
            <div className="mb-6 p-4 rounded-2xl bg-[#f5f5f7] border border-black/5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#86868b] block mb-1">
                {t("Explicación breve", "Brief Overview")}
              </span>
              <p className="text-xs sm:text-sm text-[#1d1d1f] leading-relaxed">
                {language === "en" && selectedProject.briefEn
                  ? selectedProject.briefEn
                  : selectedProject.brief}
              </p>
            </div>

            {/* Need & Solution bullets */}
            <div className="space-y-2 mb-6 text-xs text-[#515154]">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                <div>
                  <strong className="text-black">{language === "en" ? "Need: " : "Necesidad: "}</strong>
                  <span>{language === "en" && selectedProject.needEn ? selectedProject.needEn : selectedProject.need}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                <div>
                  <strong className="text-black">{language === "en" ? "Delivered Solution: " : "Solución entregada: "}</strong>
                  <span>{language === "en" && selectedProject.solutionEn ? selectedProject.solutionEn : selectedProject.solution}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/525529640104?text=${encodeURIComponent(
                  language === "en"
                    ? `Hello, I would like to request information on a project similar to: ${selectedProject.titleEn || selectedProject.title}`
                    : `Hola, me interesa conocer información de un proyecto similar a: ${selectedProject.title}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-full text-xs font-semibold text-white bg-black hover:bg-capelton-green transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>{t("Cotizar proyecto similar", "Quote similar project")}</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="w-full sm:w-auto py-3 px-5 rounded-full text-xs font-semibold text-[#1d1d1f] bg-[#f5f5f7] hover:bg-[#e8e8ed] transition-colors"
              >
                {t("Cerrar", "Close")}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
