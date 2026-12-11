"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  X,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SciFiHeading from "@/components/SciFiHeading";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { CONTACT_INFO } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";

interface Pillar {
  id: string;
  eyebrow: string;
  eyebrowEn: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  modalTitle: string;
  modalTitleEn: string;
  modalSubtitle: string;
  modalSubtitleEn: string;
  points: string[];
  pointsEn: string[];
  ctaText: string;
  ctaTextEn: string;
  whatsappMessage: string;
  whatsappMessageEn: string;
}

const threePillars: Pillar[] = [
  {
    id: "operacion",
    eyebrow: "Pilar 1",
    eyebrowEn: "Pillar 1",
    title: "Entendemos tu operación",
    titleEn: "Understand the Operation",
    description:
      "Consideramos quién utilizará la unidad y la rutina real en campo. Analizamos actividades, personal y condiciones del terreno para definir distribuciones ergonómicas con mobiliario de línea y opciones a medida.",
    descriptionEn:
      "We consider who uses the unit and the actual jobsite routine. We analyze team workflows and terrain constraints to deliver ergonomic layouts with standard and custom-built furnishings.",
    image: "/images/CM_10M_Vista_01_cropped.png",
    modalTitle: "Entendemos tu Operación",
    modalTitleEn: "Understand the Operation",
    modalSubtitle: "Espacios de trabajo funcionales que responden a lo que realmente pasa en obra.",
    modalSubtitleEn: "Functional workspaces designed around what actually happens on the jobsite.",
    points: [
      "Distribuciones optimizadas para flujo de trabajo, puestos operativos y salas técnicas.",
      "Mobiliario de línea incluido según modelo y servicio de fabricación de mobiliario a la medida.",
      "Piso laminado SPC antideslizante (aleación mineral con PVC) de alta resistencia a humedad y tránsito rudo.",
      "Flexibilidad en venta y renta adaptable al tamaño, duración y exigencias de cada proyecto.",
    ],
    pointsEn: [
      "Floor plans optimized for workflow efficiency, technical stations, and circulation.",
      "Standard factory furnishings included per model with custom-built carpentry options.",
      "Moisture-resistant, slip-resistant SPC rigid-core mineral alloy flooring engineered for heavy traffic.",
      "Sale and rental flexibility scalable to project size, duration, and field requirements.",
    ],
    ctaText: "Cotizar unidad para mi operación",
    ctaTextEn: "Quote unit for my operation",
    whatsappMessage: "Hola, me interesa una oficina móvil adaptada a las necesidades operativas de mi proyecto.",
    whatsappMessageEn: "Hello, I am interested in a mobile workspace tailored to our project's operational needs.",
  },
  {
    id: "fabricacion",
    eyebrow: "Pilar 2",
    eyebrowEn: "Pillar 2",
    title: "Fabricamos con propósito",
    titleEn: "Build with Purpose",
    description:
      "Estructura de acero de alta resistencia y muros de panel sándwich de 3” en lámina pintro con pintura al horno. Aislamiento termoacústico, propiedades ignífugas y resistencia al agua en intemperie severa.",
    descriptionEn:
      "High-strength steel framing and 3-inch insulated sandwich panels with baked-on enamel finish. Superior thermal, acoustic, fire-retardant, and water-resistant performance.",
    image: "/images/models/cm10m-thumb.webp?v=2027",
    modalTitle: "Fabricamos con Propósito",
    modalTitleEn: "Build with Purpose",
    modalSubtitle: "Materiales certificados y ensamblaje industrial para resistir intemperie y traslado continuo.",
    modalSubtitleEn: "Certified industrial materials engineered for harsh weather and repeated transport.",
    points: [
      "Chasis y estructura de acero de alta resistencia con acabado en pintura automotriz.",
      "Muros de panel sándwich de 3 pulgadas: ignífugo, aislante térmico, aislante acústico y resistente al agua.",
      "Cubierta de techo continua sin uniones intermedias y plafón reticulado con aislante térmico oculto.",
      "Instalación eléctrica bajo norma NOM, iluminación LED eficiente y climatización tipo minisplit.",
    ],
    pointsEn: [
      "High-strength structural steel chassis with automotive-grade protective coating.",
      "3-inch sandwich wall panels: fire-retardant, thermal-insulating, sound-dampening, and weather-resistant.",
      "Continuous roof sheet and drop ceiling with concealed thermal insulation barrier.",
      "NOM-compliant electrical systems, efficient LED lighting, and high-efficiency minisplit climate control.",
    ],
    ctaText: "Consultar especificaciones de fabricación",
    ctaTextEn: "Check manufacturing specifications",
    whatsappMessage: "Hola, deseo conocer detalles técnicos y especificaciones de fabricación de las oficinas móviles.",
    whatsappMessageEn: "Hello, I would like to learn more about the technical manufacturing specifications of Capelton mobile workspaces.",
  },
  {
    id: "acompanamiento",
    eyebrow: "Pilar 3",
    eyebrowEn: "Pillar 3",
    title: "Acompañamos cada entrega",
    titleEn: "Deliver with Care",
    description:
      "Más de una década resolviendo lo crítico para más de 300 clientes al año. Coordinación logística integral, entrega directa de planta a toda la República y garantía directa de fábrica en condiciones reales.",
    descriptionEn:
      "Over a decade resolving critical infrastructure for 300+ clients annually. Direct factory delivery nationwide and comprehensive factory warranty under real operating conditions.",
    image: "/images/proyectos/CFE.webp",
    modalTitle: "Acompañamos Cada Entrega",
    modalTitleEn: "Deliver with Care",
    modalSubtitle: "Compromiso técnico y atención directa de fábrica antes, durante y después del montaje.",
    modalSubtitleEn: "Direct factory support before, during, and after deployment on site.",
    points: [
      "Asesoría técnica directa de fábrica para dimensionar el espacio según equipo y normatividad.",
      "Garantía directa de fábrica en estructura, materiales y ensambles bajo operación real.",
      "Mantenimiento proactivo con protocolos de inspección industrial para máxima vida útil.",
      "Logística nacional y entrega directa en obra con soporte en nivelación y maniobra.",
    ],
    pointsEn: [
      "Direct technical engineering guidance to size your workspace by team headcount and site needs.",
      "Direct factory warranty covering structure, materials, and assemblies under real jobsite operating conditions.",
      "Proactive maintenance services with industrial inspection protocols to maximize lifespan.",
      "Nationwide logistics and direct jobsite delivery with leveling and rigging support.",
    ],
    ctaText: "Hablar con un asesor técnico",
    ctaTextEn: "Talk to a technical advisor",
    whatsappMessage: "Hola, necesito asesoría técnica para coordinar un despliegue de oficinas móviles en obra.",
    whatsappMessageEn: "Hello, I need technical guidance to coordinate mobile workspace deployment on our jobsite.",
  },
];

export default function WhyCapelton() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const cmsWhy = data.whyCapelton;
  const cmsPillars = cmsWhy?.pillars || [];

  const [selectedCard, setSelectedCard] = useState<Pillar | null>(null);

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCard(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Sync CMS pillars if present, otherwise fallback strictly to the 3 verified pillars
  const activePillars: Pillar[] = threePillars.map((p) => {
    const cmsMatch = cmsPillars.find((item) => item.id === p.id);
    if (!cmsMatch) return p;
    return {
      ...p,
      eyebrow: cmsMatch.eyebrow || p.eyebrow,
      eyebrowEn: cmsMatch.eyebrowEn || p.eyebrowEn,
      title: cmsMatch.title || p.title,
      titleEn: cmsMatch.titleEn || p.titleEn,
      description: cmsMatch.description || p.description,
      descriptionEn: cmsMatch.descriptionEn || p.descriptionEn,
      image: cmsMatch.image || p.image,
      modalTitle: cmsMatch.modalTitle || p.modalTitle,
      modalTitleEn: cmsMatch.modalTitleEn || p.modalTitleEn,
      modalSubtitle: cmsMatch.modalSubtitle || p.modalSubtitle,
      modalSubtitleEn: cmsMatch.modalSubtitleEn || p.modalSubtitleEn,
      points: cmsMatch.points && cmsMatch.points.length > 0 ? cmsMatch.points : p.points,
      pointsEn: (cmsMatch as any).pointsEn && (cmsMatch as any).pointsEn.length > 0 ? (cmsMatch as any).pointsEn : p.pointsEn,
      ctaText: cmsMatch.ctaText || p.ctaText,
      ctaTextEn: (cmsMatch as any).ctaTextEn || p.ctaTextEn,
      whatsappMessage: cmsMatch.whatsappMessage || p.whatsappMessage,
    };
  });

  return (
    <section id="por-que-capelton" className="py-20 sm:py-28 bg-[#f5f5f7] text-[#1d1d1f] relative overflow-hidden">
      {/* Ambient Radial Pulse in Capelton Green */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-gradient-to-r from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[140px] pointer-events-none animate-pulse duration-[6000ms]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <FadeIn direction="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs sm:text-sm font-semibold text-capelton-green uppercase tracking-wider block mb-2">
                {language === "en" ? (cmsWhy?.eyebrowEn || "WHAT SETS US APART") : (cmsWhy?.eyebrow || "LO QUE NOS DISTINGUE")}
              </span>
              <SciFiHeading
                text={
                  cmsWhy?.heading
                    ? (language === "en" ? (cmsWhy.headingEn || cmsWhy.heading) : cmsWhy.heading)
                    : t("Lo que nos distingue está en cómo trabajamos.", "What sets us apart is how we work.")
                }
                as="h2"
                align="left"
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.1]"
                showLaser={false}
                showHudTag={false}
                duration={700}
              />
              <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed mt-3 max-w-2xl">
                {language === "en"
                  ? (cmsWhy?.subtitleEn || "We design for daily jobsite realities, build with structural rigidity, and support every delivery directly from the factory.")
                  : (cmsWhy?.subtitle || "Diseñamos para la rutina en campo, construimos con rigidez estructural y acompañamos cada entrega sin intermediarios.")}
              </p>
            </div>

            <div className="flex items-center gap-4 self-start sm:self-auto">
              <Link
                href="/#modelos"
                className="text-sm font-semibold text-[#0066cc] hover:underline flex items-center gap-1 group whitespace-nowrap"
              >
                <span>{t("Explorar catálogo de modelos", "Explore catalog models")}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* Los Tres Pilares Fundamentales (Grid de 3 columnas) */}
        <FadeIn direction="up" delay={120}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {activePillars.map((item) => {
              const currentEyebrow = language === "en" ? item.eyebrowEn : item.eyebrow;
              const currentTitle = language === "en" ? item.titleEn : item.title;
              const currentDescription = language === "en" ? item.descriptionEn : item.description;

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedCard(item)}
                  className="bg-white rounded-[28px] p-7 sm:p-8 flex flex-col justify-between shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-neutral-100 hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)] transition-all duration-300 relative group cursor-pointer select-none"
                >
                  {/* Top Text Group */}
                  <div>
                    <span className="inline-block text-xs font-semibold text-capelton-green uppercase tracking-wider mb-2">
                      {currentEyebrow}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1d1d1f] tracking-tight leading-[1.2] mb-3 group-hover:text-capelton-green transition-colors">
                      {currentTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6e6e73] font-normal leading-relaxed">
                      {currentDescription}
                    </p>
                  </div>

                  {/* Visual Showcase Center */}
                  <div className="relative w-full h-44 sm:h-52 flex items-center justify-center my-6 bg-[#fbfbfd] rounded-2xl p-4 border border-black/5 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={currentTitle}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-contain p-2 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.06)] transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Bottom Row with circular + button */}
                  <div className="flex items-center justify-between pt-2 border-t border-black/5">
                    <span className="text-xs font-semibold text-[#86868b] group-hover:text-black transition-colors">
                      {t("Ver detalles del pilar", "View pillar details")}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCard(item);
                      }}
                      aria-label={`${t("Ver detalles de", "View details of")} ${currentTitle}`}
                      className="w-9 h-9 rounded-full bg-[#f5f5f7] group-hover:bg-black group-hover:text-white text-[#1d1d1f] flex items-center justify-center transition-all duration-300 group-hover:scale-110 active:scale-95 shadow-xs shrink-0"
                    >
                      <Plus className="w-4 h-4 transition-transform group-hover:rotate-90 duration-300" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>

      {/* Detail Modal Dialog */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedCard(null);
            }
          }}
        >
          <div
            className="bg-white rounded-[28px] max-w-lg w-full p-7 sm:p-9 shadow-2xl relative animate-in zoom-in-95 duration-200 border border-black/5"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              aria-label={t("Cerrar modal", "Close modal")}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] flex items-center justify-center text-[#1d1d1f] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="mb-6 pr-8">
              <span className="inline-block text-xs font-semibold text-capelton-green uppercase tracking-wider mb-2">
                {language === "en" ? selectedCard.eyebrowEn : selectedCard.eyebrow}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight leading-tight mb-2">
                {language === "en" ? selectedCard.modalTitleEn : selectedCard.modalTitle}
              </h3>
              <p className="text-sm text-[#6e6e73] font-normal leading-relaxed">
                {language === "en" ? selectedCard.modalSubtitleEn : selectedCard.modalSubtitle}
              </p>
            </div>

            {/* Modal Checklist */}
            <div className="space-y-3.5 mb-8">
              {(language === "en" ? selectedCard.pointsEn : selectedCard.points).map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#1d1d1f] font-normal leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`${CONTACT_INFO.ventas.waLink}?text=${encodeURIComponent(
                  language === "en" ? selectedCard.whatsappMessageEn : selectedCard.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("ventas", `why_pillar_${selectedCard.id}`)}
                className="w-full py-3.5 px-6 rounded-full text-xs font-semibold text-white bg-black hover:bg-capelton-green transition-all shadow-md flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{language === "en" ? selectedCard.ctaTextEn : selectedCard.ctaText}</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                className="w-full sm:w-auto py-3.5 px-6 rounded-full text-xs font-semibold text-[#1d1d1f] bg-[#f5f5f7] hover:bg-[#e8e8ed] transition-colors text-center"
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
