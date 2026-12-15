"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, X, MessageCircle, CheckCircle2, ChevronDown } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { COMMERCIAL_WHATSAPP_NUMBER, CONTACT_INFO } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";

const PROJECTS_DATA = [
  {
    title: "Campamento CFE",
    titleEn: "CFE Base Camp",
    location: "Presa Peñitas, Chis.",
    locationEn: "Peñitas Dam, Chiapas",
    category: "Complejo Habitacional & Cocina",
    categoryEn: "Housing Complex & Kitchen",
    image: "/images/proyectos/cfe-campamento-hd.webp",
    status: "Proyecto concluido y entregado",
    statusEn: "Completed and delivered project",
    brief: "Módulos de dormitorio masivo y cocina industrial para cuadrillas de mantenimiento hidroeléctrico.",
    briefEn: "High-capacity sleeper modules and industrial kitchen unit for hydroelectric maintenance crews.",
    need: "Alojamiento y servicios de alimentación para cuadrillas técnicas durante maniobras en presa hidroeléctrica en sitio remoto.",
    needEn: "Housing and dining facilities for technical crews deployed at a demanding remote hydroelectric worksite.",
    solution: "Complejo modular con dormitorios masivos aislados térmicamente y unidad de cocina industrial equipada.",
    solutionEn: "Insulated modular sleeper complex combined with fully equipped industrial kitchen unit.",
    operation: "Hospedaje continuo y preparación de alimentos en sitio para el personal técnico sin desplazamientos diarios.",
    operationEn: "Continuous on-site accommodation and dining services for technical crews, eliminating daily transit.",
  },
  {
    title: "SEMAR • Secretaría de Marina",
    titleEn: "Mexican Navy (SEMAR)",
    location: "Aeropuerto AIFA, Edo. Méx.",
    locationEn: "AIFA International Airport, Mexico",
    category: "Mando Operativo CM-17M",
    categoryEn: "Operational Command CM-17M",
    image: "/images/proyectos/AIFA.webp",
    status: "Proyecto concluido y entregado",
    statusEn: "Completed and delivered project",
    brief: "Espacio insignia de 17 metros para oficinas de supervisión y centro de control estratégico en sitio.",
    briefEn: "17-meter flagship unit for on-site executive supervision and strategic airfield command.",
    need: "Centro de mando y supervisión en sitio de gran escala durante despliegues y control perimetral.",
    needEn: "Large-scale on-site supervision and command center during strategic airfield deployment.",
    solution: "Oficina móvil insignia CM-17M de 17 metros con áreas privadas de mando y sala técnica de juntas.",
    solutionEn: "Flagship 17-meter CM-17M mobile office with private command quarters and technical conference room.",
    operation: "Coordinación técnica, supervisión de obra aeroportuaria y centro de juntas estratégicas en pista.",
    operationEn: "Technical coordination, airfield worksite supervision, and strategic meeting center directly on site.",
  },
  {
    title: "Michelin Car Center",
    titleEn: "Michelin Car Center",
    location: "Polanco, CDMX",
    locationEn: "Polanco, Mexico City",
    category: "Comercial & Módulo de Atención",
    categoryEn: "Commercial & Mobile Workshop",
    image: "/images/proyectos/michelin-express-hd.webp",
    status: "Proyecto concluido y entregado",
    statusEn: "Completed and delivered project",
    brief: "Módulo de atención corporativa y recepción de clientes con acabados ejecutivos de rápida instalación.",
    briefEn: "Corporate customer service and reception unit with executive finishes deployed rapidly.",
    need: "Módulo de recepción comercial y punto de venta ágil en predio urbano sin requerir obra civil permanente.",
    needEn: "Customer service and retail consultation point deployed rapidly without permanent civil construction.",
    solution: "Módulo ejecutivo CM-6M climatizado con piso SPC, ventanería panorámica y acabados corporativos.",
    solutionEn: "Executive climate-controlled CM-6M unit with SPC flooring, panoramic windows, and corporate finish.",
    operation: "Atención comercial a clientes, asesoría técnica de neumáticos y recepción administrativa en patio.",
    operationEn: "Commercial customer reception, technical tire consultation, and on-site administrative handovers.",
  },
  {
    title: "Liverpool Car Center",
    titleEn: "Liverpool Car Center",
    location: "Polanco, CDMX",
    locationEn: "Polanco, Mexico City",
    category: "Logística y Servicio",
    categoryEn: "Logistics & Service",
    image: "/images/proyectos/LIVERPOOL.webp",
    status: "Proyecto concluido y entregado",
    statusEn: "Completed and delivered project",
    brief: "Espacio climatizado de rápida instalación para control administrativo y servicios técnicos automotrices.",
    briefEn: "Rapid-installation climate-controlled office for fleet management and automotive technical services.",
    need: "Espacio de control logístico y técnico contiguo a zona de maniobras automotrices.",
    needEn: "Technical operations office positioned directly adjacent to busy vehicle service bays.",
    solution: "Módulo móvil reforzado con distribución adaptada para supervisión operativa y entrega técnica.",
    solutionEn: "Heavy-duty mobile workspace configured for site supervision and client vehicle handovers.",
    operation: "Control administrativo de flotilla vehicular, recepción de insumos y entrega de unidades.",
    operationEn: "Fleet administrative management, parts reception, and vehicle handover operations.",
  },
  {
    title: "Juzgado Itinerante",
    titleEn: "Itinerant Courtroom",
    location: "Toluca, Edo. Méx.",
    locationEn: "Toluca, State of Mexico",
    category: "Poder Judicial",
    categoryEn: "Judicial Branch",
    image: "/images/proyectos/JURADO.webp",
    status: "Proyecto concluido y entregado",
    statusEn: "Completed and delivered project",
    brief: "Oficina móvil adaptada para impartición de justicia y audiencias periciales en campo.",
    briefEn: "Mobile office adapted for judicial proceedings and on-site expert hearings.",
    need: "Espacio digno, privado y climatizado para audiencias periciales y atención ciudadana foránea.",
    needEn: "Dignified, climate-controlled space for public hearings and itinerant court proceedings.",
    solution: "Unidad CM-10M con doble privado, aislamiento termoacústico y cableado estructurado para cómputo.",
    solutionEn: "CM-10M mobile office with private hearing rooms, thermo-acoustic insulation, and data cabling.",
    operation: "Impartición de audiencias periciales foráneas, desahogo de pruebas y atención ciudadana directa.",
    operationEn: "Itinerant judicial hearings, forensic expert evaluations, and direct citizen legal attention.",
  },
  {
    title: "Unidad Médica Comunitaria",
    titleEn: "Community Health Clinic",
    location: "Tlalnepantla, Edo. Méx.",
    locationEn: "Tlalnepantla, State of Mexico",
    category: "Salud Comunitaria",
    categoryEn: "Community Health",
    image: "/images/proyectos/MASTO.webp",
    status: "Proyecto concluido y entregado",
    statusEn: "Completed and delivered project",
    brief: "Clínica móvil con acabados sanitarios y aire acondicionado para brigadas de salud preventiva.",
    briefEn: "Mobile clinic with sanitary finishes and high-efficiency climate control for preventive health brigades.",
    need: "Consultorio móvil de diagnóstico preventivo y mastografía con condiciones higiénicas certificables.",
    needEn: "Preventive health screening mobile clinic adhering to certifiable sanitation protocols.",
    solution: "Módulo de salud con superficies lavables antibacterianas, climatización Minisplit y área privada de auscultación.",
    solutionEn: "Mobile healthcare unit with washable antimicrobial surfaces, Minisplit HVAC, and clinical examination space.",
    operation: "Brigadas itinerantes de mastografía y consultas médicas de prevención en comunidades de difícil acceso.",
    operationEn: "Itinerant mammography brigades and preventive clinical consultations in communities without fixed clinics.",
  },
];

type ProjectItem = (typeof PROJECTS_DATA)[0];

export default function ProjectsSection() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const cmsProjects = data.projectsSection?.projects || [];
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});
  const toggleProjectDetails = (key: string) => {
    setExpandedProjects((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const activeProjects: ProjectItem[] = PROJECTS_DATA.map((p, idx) => {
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
      operation: (cmsMatch as any).operation || p.operation,
      operationEn: (cmsMatch as any).operationEn || p.operationEn,
      status: (cmsMatch as any).status || p.status,
      statusEn: (cmsMatch as any).statusEn || p.statusEn,
      brief: (cmsMatch as any).description || p.brief,
      briefEn: (cmsMatch as any).descriptionEn || p.briefEn,
    };
  });

  return (
    <section
      id="proyectos"
      className="py-20 sm:py-28 bg-[#fafafa] text-[#1d1d1f] relative overflow-hidden border-t border-black/5 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn direction="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-capelton-green block mb-1">
                {t("EN TERRITORIO REAL", "ON THE GROUND")}
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight leading-[1.1]">
                {t("Proyectos realizados", "Delivered Projects")}
              </h2>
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {activeProjects.map((proj, idx) => {
            const title = language === "en" && proj.titleEn ? proj.titleEn : proj.title;
            const location = language === "en" && proj.locationEn ? proj.locationEn : proj.location;
            const needText = language === "en" && proj.needEn ? proj.needEn : proj.need;
            const solutionText = language === "en" && proj.solutionEn ? proj.solutionEn : proj.solution;
            const operationText = language === "en" && proj.operationEn ? proj.operationEn : proj.operation;

            return (
              <FadeIn key={idx} delay={idx * 60} direction="up">
                <article className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-black/8 hover:border-capelton-green/45 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    data-project-card="true"
                    className="relative w-full h-56 sm:h-64 overflow-hidden bg-neutral-900 text-left block cursor-pointer shrink-0"
                  >
                    <Image
                      src={proj.image}
                      alt={`${title} - Solución modular instalada en ${location} | Capelton México`}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center transform motion-safe:group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15"
                    />

                    <div className="absolute top-3.5 left-3.5 z-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-md text-white border border-white/15 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-capelton-green" />
                        {language === "en" ? "Verified Client" : "Cliente confirmado"}
                      </span>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-1 group-hover:text-capelton-glow transition-colors">
                        {title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-white/85 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                        <span>{location}</span>
                      </div>
                    </div>
                  </button>

                  {/* Collapsible Project Details Accordion */}
                  <div className="px-4 py-3 sm:px-5 sm:py-3.5 flex-1 flex flex-col gap-3 text-left bg-white">
                    <button
                      type="button"
                      onClick={() => toggleProjectDetails(proj.title)}
                      aria-expanded={Boolean(expandedProjects[proj.title])}
                      className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#fafafa] hover:bg-black/[0.04] border border-black/8 text-xs font-bold text-[#111827] transition-colors cursor-pointer"
                    >
                      <span>{t("Detalles", "Details")}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                          expandedProjects[proj.title] ? "rotate-180 text-capelton-green" : ""
                        }`}
                      />
                    </button>

                    {expandedProjects[proj.title] && (
                      <div className="space-y-2.5 text-xs pt-0.5">
                        <div className="p-2.5 rounded-xl bg-[#fafafa] border border-black/5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-capelton-green block mb-0.5">
                            {t("1. Qué necesitaba el cliente", "1. Client Need")}
                          </span>
                          <p className="text-[#3a3a3c] leading-snug">{needText}</p>
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#fafafa] border border-black/5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-capelton-green block mb-0.5">
                            {t("2. Qué solución fabricamos", "2. Solution Built")}
                          </span>
                          <p className="text-[#3a3a3c] leading-snug">{solutionText}</p>
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#fafafa] border border-black/5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-capelton-green block mb-0.5">
                            {t("3. Uso operativo", "3. Operational Use")}
                          </span>
                          <p className="text-[#3a3a3c] leading-snug">{operationText}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(proj)}
                          className="text-xs font-bold text-[#111827] hover:text-capelton-green inline-flex items-center gap-1 self-start pt-1 cursor-pointer transition-colors"
                        >
                          <span>{t("Ampliar ficha del proyecto", "Expand project case")}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        {/* Section Closing CTA */}
        <FadeIn direction="up" delay={120}>
          <div className="mt-12 text-center">
            <a
              href={`https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                language === "en"
                  ? "Hello, I saw your delivered projects online and would like to quote a similar CAPELTON project."
                  : "Hola, vi sus proyectos realizados en la web y me interesa cotizar un proyecto similar con CAPELTON."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              data-department="ventas"
              data-tracking-context="projects_cotizar_similar"
              onClick={() => trackWhatsAppClick("ventas", "projects_cotizar_similar")}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all duration-300 shadow-[0_6px_24px_rgba(0,177,64,0.35)] hover:shadow-[0_8px_30px_rgba(0,177,64,0.45)]"
            >
              <MessageCircle className="w-4 h-4 fill-white shrink-0" />
              <span>{t("COTIZAR PROYECTO SIMILAR", "QUOTE SIMILAR PROJECT")}</span>
            </a>
          </div>
        </FadeIn>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200 border border-black/5">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label={t("Cerrar modal", "Close modal")}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] flex items-center justify-center text-[#1d1d1f] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden mb-5 bg-neutral-100">
              <Image
                src={selectedProject.image}
                alt={`${language === "en" && selectedProject.titleEn ? selectedProject.titleEn : selectedProject.title} - Proyecto modular entregado en ${language === "en" && selectedProject.locationEn ? selectedProject.locationEn : selectedProject.location} | Capelton México`}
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

            <div className="mb-3 pr-6">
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

            <div className="mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-capelton-green/10 text-capelton-green border border-capelton-green/20">
                <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green" />
                {language === "en"
                  ? selectedProject.statusEn || "Completed and delivered project"
                  : selectedProject.status || "Proyecto concluido y entregado"}
              </span>
            </div>

            <div className="mb-5 p-4 rounded-2xl bg-[#f5f5f7] border border-black/5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#86868b] block mb-1">
                {t("Resumen del proyecto", "Project Summary")}
              </span>
              <p className="text-xs sm:text-sm text-[#1d1d1f] leading-relaxed">
                {language === "en" && selectedProject.briefEn
                  ? selectedProject.briefEn
                  : selectedProject.brief}
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="p-3.5 rounded-xl bg-white border border-neutral-200/80 shadow-2xs">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-5 h-5 rounded-full bg-capelton-green/10 text-capelton-green font-bold text-[11px] flex items-center justify-center shrink-0">
                    1
                  </span>
                  <strong className="text-xs font-bold text-black uppercase tracking-wide">
                    {language === "en" ? "Client Need" : "Necesidad del cliente"}
                  </strong>
                </div>
                <p className="text-xs text-[#515154] pl-7 leading-relaxed">
                  {language === "en" && selectedProject.needEn ? selectedProject.needEn : selectedProject.need}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-neutral-200/80 shadow-2xs">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-5 h-5 rounded-full bg-capelton-green/10 text-capelton-green font-bold text-[11px] flex items-center justify-center shrink-0">
                    2
                  </span>
                  <strong className="text-xs font-bold text-black uppercase tracking-wide">
                    {language === "en" ? "Modular Solution Delivered" : "Solución modular entregada"}
                  </strong>
                </div>
                <p className="text-xs text-[#515154] pl-7 leading-relaxed">
                  {language === "en" && selectedProject.solutionEn ? selectedProject.solutionEn : selectedProject.solution}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-neutral-200/80 shadow-2xs">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-5 h-5 rounded-full bg-capelton-green/10 text-capelton-green font-bold text-[11px] flex items-center justify-center shrink-0">
                    3
                  </span>
                  <strong className="text-xs font-bold text-black uppercase tracking-wide">
                    {language === "en" ? "Operational Use of the Unit" : "Uso operativo de la unidad"}
                  </strong>
                </div>
                <p className="text-xs text-[#515154] pl-7 leading-relaxed">
                  {language === "en" && selectedProject.operationEn ? selectedProject.operationEn : selectedProject.operation}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`${CONTACT_INFO.ventas.waLink}?text=${encodeURIComponent(
                  language === "en"
                    ? `Hello, I would like to request information on a project similar to: ${selectedProject.titleEn || selectedProject.title}`
                    : `Hola, me interesa conocer información de un proyecto similar a: ${selectedProject.title}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                data-department="ventas"
                data-tracking-context={`portfolio_project_${selectedProject.title}`}
                className="w-full py-3 px-5 rounded-full text-xs font-semibold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>{t("Cotizar proyecto similar", "Quote similar project")}</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="w-full sm:w-auto py-3 px-5 rounded-full text-xs font-semibold text-[#1d1d1f] bg-[#f5f5f7] hover:bg-[#e8e8ed] transition-colors cursor-pointer"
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
