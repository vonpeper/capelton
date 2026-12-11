"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, ThermometerSnowflake, Zap, X, Eye, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { usePdfViewer } from "@/context/PdfViewerContext";
import { COMMERCIAL_WHATSAPP_NUMBER } from "@/lib/data";
import FadeIn from "@/components/FadeIn";

interface Hotspot {
  id: string;
  stageId: number; // 0: Exterior, 1: Térmico/Estructural, 2: Interior
  x: string;
  y: string;
  name: string;
  nameEn: string;
  title: string;
  titleEn: string;
  badge: string;
  badgeEn: string;
  description: string;
  descriptionEn: string;
  badgePosition?: "left" | "right" | "top" | "bottom";
}

const hotspots: Hotspot[] = [
  // Stage 0: Exterior y Chasis (/images/models/cm10m.png?v=2027)
  {
    id: "techo",
    stageId: 0,
    x: "52%",
    y: "26.5%",
    badgePosition: "right",
    name: "Techo",
    nameEn: "Roof",
    title: "Techo de aluminio de una pieza",
    titleEn: "One-Piece Aluminum Roof",
    badge: "Cubierta Continua",
    badgeEn: "Seamless Roof",
    description:
      "Cubierta continua sin traslapes ni uniones intermedias que protege el espacio de lluvia continua y previene filtraciones.",
    descriptionEn:
      "Continuous seamless aluminum sheet with no intermediate laps or joints, protecting the workspace from rain and water leaks.",
  },
  {
    id: "ventanas",
    stageId: 0,
    x: "68.5%",
    y: "41.5%",
    badgePosition: "left",
    name: "Ventanas",
    nameEn: "Windows",
    title: "Ventanas con cristal de 6mm",
    titleEn: "6mm Glass Windows",
    badge: "Cristal 6mm y Mosquitero",
    badgeEn: "6mm Glass & Screen",
    description:
      "Ventanería de aluminio con cancelería industrial, cristal de 6mm, mosquiteros y sellos perimetrales contra polvo y lluvia en obra.",
    descriptionEn:
      "Heavy-duty aluminum window frames with 6mm glass, insect screens, and perimeter weather seals against jobsite dust and rain.",
  },
  {
    id: "chasis",
    stageId: 0,
    x: "42%",
    y: "64%",
    badgePosition: "left",
    name: "Chasis",
    nameEn: "Chassis",
    title: "Estructura de Acero de Alta Resistencia",
    titleEn: "High-Strength Steel Chassis",
    badge: "Acero y Pintura Automotriz",
    badgeEn: "Steel & Automotive Finish",
    description:
      "Estructura de acero de alta resistencia y chasis con pintura automotriz, diseñado para soportar traslados en terracería e izaje con grúa.",
    descriptionEn:
      "High-strength steel framing and chassis with automotive-grade protective finish, engineered to endure unpaved road transport and crane rigging.",
  },
  {
    id: "escalera",
    stageId: 0,
    x: "64.5%",
    y: "68.5%",
    badgePosition: "right",
    name: "Escalera",
    nameEn: "Steps",
    title: "Escalera antiderrapante y nivelación",
    titleEn: "Anti-Slip Steps & Leveling Jacks",
    badge: "Lámina Antiderrapante",
    badgeEn: "Anti-Slip Steel",
    description:
      "Escalera de lámina de acero antiderrapante color negro y gatos estabilizadores perimetrales para nivelación firme en terrenos irregulares.",
    descriptionEn:
      "Black anti-slip steel access steps and perimeter leveling jacks engineered for solid, level positioning on uneven ground.",
  },

  // Stage 1: Muros Aislados de 3” (/images/models/cm10m/perspectiva_clima_2027.webp?v=2027)
  {
    id: "aislamiento",
    stageId: 1,
    x: "53%",
    y: "44%",
    badgePosition: "left",
    name: "Muros 3”",
    nameEn: "3\" Wall Panels",
    title: "Muros Panel Sándwich de 3”",
    titleEn: "3\" Insulated Sandwich Wall Panels",
    badge: "Lámina Pintro // Ignífugo y Térmico",
    badgeEn: "Pintro Steel // Fire & Thermal Rated",
    description:
      "Panel sándwich de 3 pulgadas con cubierta de lámina pintro blanco brillante: ignífugo, aislante térmico, acústico y resistente al agua.",
    descriptionEn:
      "3-inch sandwich panels with gloss white pre-painted steel facing: certified fire-retardant, thermal-insulating, sound-dampening, and weather-resistant.",
  },
  {
    id: "antitorsion",
    stageId: 1,
    x: "50%",
    y: "63.5%",
    badgePosition: "left",
    name: "Estructura",
    nameEn: "Steel Frame",
    title: "Estructura de Acero",
    titleEn: "Steel Framing",
    badge: "Soldadura Reforzada",
    badgeEn: "Reinforced Welds",
    description:
      "Estructura de acero con soldadura reforzada en chasis y bastidor, diseñada para maniobras de izaje y traslados continuos en obra.",
    descriptionEn:
      "Reinforced steel framing with certified welds on chassis and subfloor, engineered for crane rigging and repeated jobsite transport.",
  },
  {
    id: "aire-acondicionado",
    stageId: 1,
    x: "76.5%",
    y: "50.5%",
    badgePosition: "bottom",
    name: "Aire Acondicionado",
    nameEn: "Air Conditioning",
    title: "Aire Acondicionado Integrado",
    titleEn: "Integrated Inverter AC",
    badge: "Eficiencia Térmica",
    badgeEn: "Thermal Efficiency",
    description:
      "Unidad exterior de aire acondicionado minisplit de alta eficiencia con ductería protegida y sellado perimetral contra humedad.",
    descriptionEn:
      "High-efficiency outdoor minisplit air conditioning unit with concealed ductwork and perimeter moisture seal.",
  },

  // Stage 2: Habitabilidad Interior (/images/models/cm6m/CM-6-BP-ret.jpg)
  {
    id: "led",
    stageId: 2,
    x: "66%",
    y: "17%",
    name: "Iluminación y Plafón",
    nameEn: "Lighting & Ceiling",
    title: "Plafón Reticulado con LED",
    titleEn: "Drop Ceiling with LED Fixtures",
    badge: "Plafón con Aislante Oculto",
    badgeEn: "Ceiling with Hidden Insulation",
    description:
      "Plafón reticulado de yeso con aislante térmico oculto y lámparas LED empotradas de bajo consumo para iluminación uniforme y clara.",
    descriptionEn:
      "Gypsum drop ceiling with concealed thermal insulation barrier and recessed low-consumption LED lighting fixtures.",
  },
  {
    id: "aire-acondicionado-interior",
    stageId: 2,
    x: "61%",
    y: "36%",
    name: "Aire Acondicionado",
    nameEn: "Minisplit AC",
    title: "Aire Acondicionado Minisplit",
    titleEn: "Minisplit Air Conditioning",
    badge: "Control Digital",
    badgeEn: "Digital Control",
    description:
      "Unidad interior de aire acondicionado tipo minisplit silenciosa con control digital de temperatura, programable para jornada laboral continua.",
    descriptionEn:
      "Quiet indoor minisplit air conditioning unit with digital temperature control, programmable for continuous work shifts.",
  },
  {
    id: "electrico",
    stageId: 2,
    x: "43%",
    y: "65%",
    name: "Instalación Eléctrica",
    nameEn: "Electrical",
    title: "Instalación eléctrica industrial",
    titleEn: "Industrial Electrical Installation",
    badge: "Norma NOM",
    badgeEn: "NOM Standard",
    description:
      "Centro de carga con pastillas termomagnéticas, cableado canalizado oculto y contactos de 127V listos para conectar acometida.",
    descriptionEn:
      "Load center with breaker protection, concealed wiring, and 127V grounded outlets ready to operate upon utility connection.",
  },
  {
    id: "piso",
    stageId: 2,
    x: "52%",
    y: "92%",
    name: "Piso SPC",
    nameEn: "SPC Flooring",
    title: "Piso Laminado SPC Mineral",
    titleEn: "SPC Mineral Core Flooring",
    badge: "Antiderrapante y Lavable",
    badgeEn: "Washable & Anti-Slip",
    description:
      "Piso laminado SPC (aleación de minerales con PVC) de superficie lavable resistente a la humedad, antideslizante y formulado para uso rudo en obra.",
    descriptionEn:
      "Stone polymer composite (SPC) mineral-PVC alloy flooring: washable, moisture-resistant, slip-resistant, and built for heavy jobsite foot traffic.",
  },
];

export default function AppleScrollytelling() {
  const { t, language } = useLanguage();
  const { openPdfViewer } = usePdfViewer();
  const [activeStage, setActiveStage] = useState<number>(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  // Close active popover when pressing Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveHotspot(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const stages = [
    {
      id: 0,
      src: "/images/models/cm10m-720w.webp",
      label: "Perspectiva Exterior",
      labelEn: "Exterior Perspective",
      step: "01 / Chasis Estructural",
      stepEn: "01 / Structural Chassis",
      title: "Estructura de Acero de Alta Resistencia",
      titleEn: "High-Strength Steel Frame",
      highlight: "Garantía directa de fábrica",
      highlightEn: "Direct Factory Warranty",
      metric: "Acero y Pintro",
      metricEn: "Steel & Pintro",
      metricSub: "Chasis y pintura automotriz",
      metricSubEn: "Chassis & automotive finish",
      icon: <Layers className="w-4 h-4 text-capelton-green" />,
      description:
        "Estructura de acero con soldadura reforzada en chasis, bastidor y flecha, ensamblada para soportar maniobras de izaje con grúa y traslados en caminos de terracería.",
      descriptionEn:
        "Heavy-duty structural steel frame with reinforced welds on chassis, subfloor, and tongue. Engineered for crane rigging and unpaved jobsite transport.",
    },
    {
      id: 1,
      src: "/images/models/cm10m/perspectiva_clima_2027-720w.webp?v=2027",
      label: "Muros Aislados",
      labelEn: "Insulated Walls",
      step: "02 / Muros y Aislamiento",
      stepEn: "02 / Walls & Insulation",
      title: "Muros de Lámina Pintro de 3”",
      titleEn: "3\" Insulated Pre-Painted Steel Wall Panels",
      highlight: "Panel Aislado de 3” de Espesor",
      highlightEn: "3-Inch Insulated Core Panel",
      metric: "Lámina Pintro 3”",
      metricEn: "3\" Pre-Painted Steel",
      metricSub: "Acabado blanco brillante",
      metricSubEn: "Gloss white interior finish",
      icon: <ThermometerSnowflake className="w-4 h-4 text-capelton-green" />,
      description:
        "Muros perimetrales construidos con panel aislado de lámina pintro de 3 pulgadas de espesor y acabado interior blanco brillante, brindando aislamiento térmico y resistencia en intemperie.",
      descriptionEn:
        "Exterior and interior walls engineered with 3-inch pre-painted steel insulated panels and gloss white interior finish, delivering weather protection and efficient thermal control.",
    },
    {
      id: 2,
      src: "/images/models/cm6m/CM-6-BP-ret-720w.webp",
      label: "Interiores",
      labelEn: "Interiors",
      step: "03 / Habitabilidad",
      stepEn: "03 / Interior Living",
      title: "Habitabilidad y Acabados Ejecutivos",
      titleEn: "Executive Interior & Finishes",
      highlight: "Operativo al conectar acometida",
      highlightEn: "Fully operational upon hookup",
      metric: "Plug & Play",
      metricEn: "Plug & Play",
      metricSub: "Disponibilidad y tiempos según destino",
      metricSubEn: "Availability and lead times per destination",
      icon: <Zap className="w-4 h-4 text-capelton-green" />,
      description:
        "Instalaciones eléctricas industriales bajo norma NOM, piso SPC de alto tránsito, iluminación LED empotrada y acabados ejecutivos listos para trabajar.",
      descriptionEn:
        "Industrial electrical wiring under NOM standards, high-traffic SPC flooring, recessed LED lighting, and executive finishes ready to work.",
    },
  ];

  const currentHotspots = hotspots.filter((h) => h.stageId === activeStage);
  const activeSpot = currentHotspots.find((h) => h.id === activeHotspot);

  return (
    <section
      id="como-fabricamos"
      className="relative w-full py-16 sm:py-24 bg-white text-[#1d1d1f] overflow-hidden scroll-mt-24"
      onClick={() => setActiveHotspot(null)}
    >
      <span id="como-construimos" className="absolute -top-24 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center relative">
        {/* Apple Pearl Ambient Stage Lighting */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[700px] h-[350px] bg-gradient-to-b from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[140px] pointer-events-none [contain:paint_layout]" />

        {/* 1. Header & Stage Switcher */}
        <FadeIn direction="up">
          <div className="relative z-10 text-center max-w-3xl shrink-0">
            <span className="text-xs sm:text-sm font-semibold text-capelton-green uppercase tracking-wider block mb-2">
              {t("FICHAS TÉCNICAS Y FABRICACIÓN", "TECHNICAL SPECS & MANUFACTURING")}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1d1d1f] leading-tight">
              {t(
                "Fabricamos para las exigencias del trabajo diario.",
                "Built for the demands of daily work."
              )}
            </h2>
            <p className="text-xs sm:text-sm text-[#86868b] mt-2 font-normal">
              {t(
                "Unidad de referencia CM-10M. Las configuraciones y especificaciones varían por modelo.",
                "Reference unit: CM-10M. Configurations and specifications vary by model."
              )}
            </p>

            {/* View Switcher Pills */}
            <div className="inline-flex items-center gap-1.5 p-1 bg-black/[0.04] backdrop-blur-md rounded-full border border-black/8 shadow-2xs select-none mt-4">
              {stages.map((stage) => {
                const label = language === "en" ? stage.labelEn : stage.label;
                const isActive = activeStage === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveStage(stage.id);
                      setActiveHotspot(null);
                    }}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm rounded-full transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-black text-white font-semibold shadow-xs"
                        : "text-[#6e6e73] hover:text-black hover:bg-black/5 font-medium"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* 2. Responsive 3D Product Stage with Hotspots */}
        <div className="relative z-20 w-full max-w-4xl my-6 sm:my-8">
          <div className="relative w-full aspect-video rounded-2xl bg-gradient-to-b from-[#fbfbfd] to-[#f5f5f7] border border-black/8 shadow-inner select-none">
            {/* Background Stage Renders (strictly clipped to rounded border) */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
              {stages.map((stage, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                    activeStage === idx
                      ? "opacity-100 z-10"
                      : "opacity-0 pointer-events-none z-0"
                  }`}
                >
                  <Image
                    src={stage.src}
                    alt={language === "en" ? stage.titleEn : stage.title}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 896px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Interactive Dynamic Radar Hotspots for Active Stage */}
            <div className="absolute inset-0 pointer-events-none z-20">
              {currentHotspots.map((spot) => {
                const isSelected = activeHotspot === spot.id;
                const displayName = language === "en" ? spot.nameEn : spot.name;
                const displayTitle = language === "en" ? spot.titleEn : spot.title;
                const displayBadge = language === "en" ? spot.badgeEn : spot.badge;
                const displayDesc = language === "en" ? spot.descriptionEn : spot.description;
                const spotYNum = parseFloat(spot.y);
                const spotXNum = parseFloat(spot.x);
                const isBottomHalf = spotYNum > 55;
                const isRightHalf = spotXNum > 60;
                const isLeftHalf = spotXNum < 40;
                const pos = spot.badgePosition || (isRightHalf ? "left" : "right");
                const badgePosClass =
                  pos === "left"
                    ? "right-full mr-2 top-1/2 -translate-y-1/2"
                    : pos === "top"
                    ? "bottom-full mb-1.5 left-1/2 -translate-x-1/2"
                    : pos === "bottom"
                    ? "top-full mt-1.5 left-1/2 -translate-x-1/2"
                    : "left-full ml-2 top-1/2 -translate-y-1/2";

                return (
                  <div
                    key={spot.id}
                    style={{ left: spot.x, top: spot.y }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto transition-transform duration-200 ${
                      isSelected ? "z-50 scale-105" : "z-20 hover:scale-105"
                    }`}
                    onMouseEnter={() => {
                      if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                        setActiveHotspot(spot.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                        setActiveHotspot(null);
                      }
                    }}
                  >
                    {/* Hotspot trigger button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveHotspot((prev) => (prev === spot.id ? null : spot.id));
                      }}
                      className="relative flex items-center justify-center cursor-pointer focus:outline-none group touch-manipulation"
                      aria-label={displayName}
                    >
                      {/* Pulsing Beacon Dot - Centered exactly on (spot.x, spot.y) */}
                      <span className="relative flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7">
                        <span className="animate-ping absolute inline-flex h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-capelton-green/50 opacity-75" />
                        <span className="relative inline-flex items-center justify-center rounded-full h-3.5 w-3.5 sm:h-4 sm:w-4 bg-capelton-green text-white shadow-[0_0_12px_rgba(0,177,64,0.8)] border-2 border-white">
                          <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white" />
                        </span>
                      </span>

                      {/* Name badge positioned adjacent to dot without shifting dot's anchor */}
                      <span
                        className={`absolute ${badgePosClass} px-2 py-0.5 rounded-full backdrop-blur-md border shadow-2xs text-[10px] sm:text-[11px] font-bold transition-all whitespace-nowrap cursor-pointer select-none ${
                          isSelected
                            ? "bg-capelton-green text-white border-capelton-green shadow-xs"
                            : "bg-white/95 text-[#1d1d1f] border-black/10 group-hover:border-capelton-green group-hover:text-capelton-green"
                        }`}
                      >
                        {displayName}
                      </span>
                    </button>

                    {/* Popover Card for Desktop: with smart positioning & close button */}
                    {isSelected && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className={`hidden md:block absolute ${
                          isBottomHalf ? "bottom-full mb-3" : "top-full mt-3"
                        } ${
                          isRightHalf
                            ? "right-0"
                            : isLeftHalf
                            ? "left-0"
                            : "left-1/2 -translate-x-1/2"
                        } w-60 sm:w-72 max-w-[calc(100vw-2.5rem)] bg-white p-3.5 sm:p-4 rounded-2xl border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.2)] z-50 text-left animate-in fade-in zoom-in-95 duration-150`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-capelton-green uppercase tracking-wider bg-capelton-green/10 px-2.5 py-0.5 rounded-full">
                            {displayBadge}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveHotspot(null);
                            }}
                            className="p-1 -mr-1 -mt-1 rounded-full text-[#86868b] hover:text-black hover:bg-black/5 transition-colors cursor-pointer"
                            aria-label={t("Cerrar", "Close")}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-[#1d1d1f] mb-1">
                          {displayTitle}
                        </h4>
                        <p className="text-[11px] sm:text-[11.5px] text-[#424245] leading-relaxed">
                          {displayDesc}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dedicated Mobile Active Hotspot Information Panel (Cleanly placed below the 3D stage canvas: zero overlap with trailer or spots) */}
          <div className="md:hidden mt-3 w-full">
            {activeSpot ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full bg-white p-4 rounded-2xl border border-capelton-green/30 shadow-md text-left transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-capelton-green uppercase tracking-wider bg-capelton-green/10 px-2.5 py-0.5 rounded-full">
                    {language === "en" ? activeSpot.badgeEn : activeSpot.badge}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveHotspot(null);
                    }}
                    className="p-1 -mr-1 -mt-1 rounded-full text-[#86868b] hover:text-black hover:bg-black/5 transition-colors cursor-pointer"
                    aria-label={t("Cerrar", "Close")}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h4 className="text-sm font-bold text-[#1d1d1f] mb-1">
                  {language === "en" ? activeSpot.titleEn : activeSpot.title}
                </h4>
                <p className="text-xs text-[#424245] leading-relaxed">
                  {language === "en" ? activeSpot.descriptionEn : activeSpot.description}
                </p>
              </div>
            ) : (
              <div className="w-full text-center py-2.5 px-3 bg-black/[0.02] rounded-xl border border-black/5">
                <span className="text-xs text-[#86868b] inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-capelton-green animate-pulse" />
                  {t(
                    "Toca cualquier punto del remolque para ver especificaciones",
                    "Tap any dot on the trailer to view specifications"
                  )}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 3. Bottom 3-Card Stage Selector (Hover & Click driven) */}
        <FadeIn direction="up" delay={80} className="w-full max-w-4xl pt-1 pb-1 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            {stages.map((stage) => {
              const isActive = activeStage === stage.id;
              const title = language === "en" ? stage.titleEn : stage.title;
              const desc = language === "en" ? stage.descriptionEn : stage.description;
              const metric = language === "en" ? stage.metricEn : stage.metric;

              return (
                <div
                  key={stage.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveStage(stage.id);
                    setActiveHotspot(null);
                  }}
                  className={`cursor-pointer rounded-2xl p-3 sm:p-4 transition-all duration-200 relative border select-none ${
                    isActive
                      ? "bg-white border-capelton-green/50 shadow-md ring-1 ring-capelton-green/20"
                      : "bg-[#f5f5f7]/70 hover:bg-white border-transparent hover:border-black/5 hover:shadow-2xs opacity-85 hover:opacity-100"
                  }`}
                >
                  {/* Top Subtle Green Indicator Bar */}
                  {isActive && (
                    <div className="absolute top-0 left-4 right-4 h-[3px] bg-capelton-green rounded-full" />
                  )}

                  <div className="flex items-start justify-between mb-1.5">
                    <div className="w-7 h-7 rounded-xl bg-white flex items-center justify-center shadow-2xs border border-black/5">
                      {stage.icon}
                    </div>
                    <span
                      className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                        isActive
                          ? "bg-capelton-green/10 text-capelton-green"
                          : "bg-black/5 text-[#86868b]"
                      }`}
                    >
                      {metric}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-[13px] font-bold text-[#1d1d1f] mb-0.5">
                    {title}
                  </h3>
                  <p className="text-[10.5px] text-[#6e6e73] font-normal leading-relaxed line-clamp-2">
                    {desc}
                  </p>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* 4. Bottom Specs & Direct Spec Sheet CTA Bar */}
        <FadeIn direction="up" delay={140} className="w-full max-w-4xl pt-5 pb-1 border-t border-black/8 relative z-10 mt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center justify-around w-full sm:w-auto gap-4 sm:gap-8">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-[#86868b] block">
                  {t("Dimensiones", "Dimensions")}
                </span>
                <span className="text-xs sm:text-sm font-bold text-black">
                  10.00 × 2.40 × 3.52m
                </span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-[#86868b] block">
                  {t("Peso del remolque", "Trailer weight")}
                </span>
                <span className="text-xs sm:text-sm font-bold text-black">
                  2,000 kg
                </span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-[#86868b] block">
                  {t("Capacidad sugerida", "Suggested capacity")}
                </span>
                <span className="text-xs sm:text-sm font-bold text-capelton-green">
                  {t("11 personas", "11 people")}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
              {[
                { label: "CM-6M", url: "/fichas-tecnicas/CM-6M.pdf" },
                { label: "CM-8M", url: "/fichas-tecnicas/CM-8M.pdf" },
                { label: "CM-10M", url: "/fichas-tecnicas/CM-10M.pdf" },
                { label: "CMCV-6M2", url: "/fichas-tecnicas/CMCV-6M2.pdf" },
              ].map((sheet) => (
                <button
                  key={sheet.label}
                  type="button"
                  onClick={() =>
                    openPdfViewer(
                      sheet.url,
                      `Ficha Técnica Oficial • ${sheet.label}`,
                      sheet.label
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#1d1d1f] bg-[#f5f5f7] hover:bg-capelton-green hover:text-white border border-black/8 transition-colors cursor-pointer group"
                >
                  <Eye className="w-3.5 h-3.5 text-capelton-green group-hover:text-white transition-colors" />
                  <span>{t(`Ficha ${sheet.label}`, `${sheet.label} Spec`)}</span>
                </button>
              ))}
              <a
                href={`https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  language === "en"
                    ? "Hello, I reviewed CAPELTON manufacturing specs and would like to request a quote."
                    : "Hola, revisé las especificaciones y fichas técnicas de CAPELTON y me interesa cotizar una unidad."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                data-department="ventas"
                data-tracking-context="scrolly_cotizar_directo"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-colors shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>{t("Cotizar", "Quote")}</span>
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
