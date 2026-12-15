"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  MessageCircle,
  SlidersHorizontal,
  FileText,
  Eye,
  Check,
  Compass,
  Sliders,
} from "lucide-react";
import { ProductModel, Category } from "@/lib/types";
import { COMMERCIAL_WHATSAPP_NUMBER } from "@/lib/data";
import { getModelModality, AcquisitionModality } from "@/lib/modality";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { trackWhatsAppClick } from "@/lib/analytics";

interface ModelsCatalogProps {
  products: ProductModel[];
  categories: Category[];
}

interface OfficialModelData {
  slug: string;
  modelCode: string;
  category: string;
  modality: AcquisitionModality;
  badgeEs: string;
  badgeEn: string;
  titleEs: string;
  titleEn: string;
  queEsEs: string;
  queEsEn: string;
  operacionEs: string;
  operacionEn: string;
  configuracionEs: string[];
  configuracionEn: string[];
  dimensions: string;
  capacityEs: string;
  capacityEn: string;
  weightEs: string;
  weightEn: string;
  loadEs: string;
  loadEn: string;
  pdfUrl: string;
  image: string;
}

const OFFICIAL_CATALOG_MODELS: OfficialModelData[] = [
  {
    slug: "cmv6m2",
    modelCode: "CMCV-6M2",
    category: "casetas",
    modality: "venta_y_renta",
    badgeEs: "CASETA",
    badgeEn: "SECURITY BOOTH",
    titleEs: "Caseta de vigilancia | CMCV-6M2",
    titleEn: "Security Booth | CMCV-6M2",
    queEsEs: "Caseta móvil de vigilancia y control perimetral compacta para operaciones de acceso continuo.",
    queEsEn: "Compact mobile security and perimeter access control booth for continuous checkpoint operations.",
    operacionEs: "Control perimetral, registro de accesos en obras, caseta de vigilancia 24/7 y control de contratistas.",
    operacionEn: "Perimeter access control, gatekeeping, 24/7 jobsite security, and contractor check-in.",
    configuracionEs: [
      "Escritorio de melamina negra (MDF 15 mm) con repisa",
      "Ventana corrediza de servicio de aluminio",
      "Muros termoacústicos pintro blanco brillante de 3\"",
      "Piso laminado de SPC y preparación para minisplit",
      "Contactos 127V e iluminación LED"
    ],
    configuracionEn: [
      "15mm black melamine desk with utility shelf",
      "Aluminum sliding service window",
      "3\" high-gloss white pintro insulated panels",
      "SPC laminate flooring and minisplit prep",
      "127V electrical outlets and LED lighting"
    ],
    dimensions: "2.44 × 2.44 × 2.50m",
    capacityEs: "1 a 2 personas",
    capacityEn: "1 to 2 people",
    weightEs: "850 kg",
    weightEn: "850 kg",
    loadEs: "1,200 kg",
    loadEn: "1,200 kg",
    pdfUrl: "/fichas-tecnicas/CMCV-6M2.pdf",
    image: "/images/models/cmv6m2.webp?v=2027"
  },
  {
    slug: "cm6m",
    modelCode: "CM-6M",
    category: "oficinas",
    modality: "venta_y_renta",
    badgeEs: "OFICINA",
    badgeEn: "MOBILE OFFICE",
    titleEs: "Oficina móvil de 6 metros | CM-6M",
    titleEn: "6-Meter Mobile Office | CM-6M",
    queEsEs: "Oficina móvil operativa para supervisión técnica, contratistas y residencia de obra.",
    queEsEn: "Operational mobile office engineered for technical supervision and site management.",
    operacionEs: "Supervisión de obra en sitio, coordinación de contratistas, juntas técnicas y jefatura de frente.",
    operacionEn: "Jobsite supervision, contractor coordination, technical meetings, and field operations.",
    configuracionEs: [
      "4 mesas de trabajo en melamina negra (MDF 15 mm)",
      "Muros de lámina pintro blanco brillante de 3\"",
      "Piso laminado de SPC y sistema de aire acondicionado",
      "4 ventanas de aluminio abatibles y puerta con chapa",
      "Chasis de acero con 4 torres de nivelación y escalera antiderrapante"
    ],
    configuracionEn: [
      "4 black melamine workstations (15mm MDF)",
      "3\" high-gloss white pintro insulated panels",
      "SPC laminate flooring and air conditioning system",
      "4 aluminum awning windows and exterior door with lock",
      "Steel chassis with 4 leveling jacks and non-slip stairs"
    ],
    dimensions: "6.00 × 2.50 × 3.38m",
    capacityEs: "7 personas",
    capacityEn: "7 people",
    weightEs: "1,000 kg",
    weightEn: "1,000 kg",
    loadEs: "1,500 kg",
    loadEn: "1,500 kg",
    pdfUrl: "/fichas-tecnicas/CM-6M.pdf",
    image: "/images/models/cm6m.webp?v=2027"
  },
  {
    slug: "cm8m",
    modelCode: "CM-8M",
    category: "oficinas",
    modality: "venta_y_renta",
    badgeEs: "OFICINA",
    badgeEn: "EXECUTIVE OFFICE",
    titleEs: "Oficina móvil de 8 metros | CM-8M",
    titleEn: "8-Meter Mobile Office | CM-8M",
    queEsEs: "Oficina ejecutiva móvil con medio baño privado integrado para dirección de proyecto.",
    queEsEn: "Executive mobile office with integrated private half-bathroom for project direction.",
    operacionEs: "Gerencia de proyecto, supervisión ejecutiva en sitio, atención a clientes y sala de juntas.",
    operacionEn: "Project management, executive site supervision, client reception, and conference room.",
    configuracionEs: [
      "1/2 baño privado con inodoro ecológico y lavabo",
      "4 mesas de trabajo en melamina negra (MDF 15 mm)",
      "Muros termoacústicos pintro blanco brillante de 3\"",
      "Piso laminado de SPC y sistema de aire acondicionado",
      "Chasis de acero doble eje, 4 torres de nivelación y 6 ventanas"
    ],
    configuracionEn: [
      "Private 1/2 bath with eco toilet and sink",
      "4 black melamine workstations (15mm MDF)",
      "3\" high-gloss white pintro insulated panels",
      "SPC laminate flooring and air conditioning system",
      "Dual-axle steel chassis, 4 leveling jacks, and 6 awning windows"
    ],
    dimensions: "8.00 × 2.50 × 3.42m",
    capacityEs: "9 personas",
    capacityEn: "9 people",
    weightEs: "1,800 kg",
    weightEn: "1,800 kg",
    loadEs: "3,000 kg",
    loadEn: "3,000 kg",
    pdfUrl: "/fichas-tecnicas/CM-8M.pdf",
    image: "/images/models/cm8m.webp?v=2027"
  },
  {
    slug: "cmdbc6m",
    modelCode: "CMDBC-6M",
    category: "dormitorios",
    modality: "solo_venta",
    badgeEs: "DORMITORIO",
    badgeEn: "CREW QUARTERS",
    titleEs: "Dormitorio móvil con baño | CMDBC-6M",
    titleEn: "Mobile Crew Quarters w/ Bath | CMDBC-6M",
    queEsEs: "Dormitorio móvil integral con baño completo independiente para cuadrillas técnicas.",
    queEsEn: "Turnkey mobile crew quarters with private full bathroom for technical personnel.",
    operacionEs: "Alojamiento y descanso continuo de personal técnico en frentes remotos y campamentos de obra.",
    operacionEn: "Continuous rest and living quarters for technical crews on remote sites and camps.",
    configuracionEs: [
      "Literas para 4 personas con colchones",
      "Baño completo con regadera premium, cancel, lavabo e inodoro",
      "Cocineta con tarja y calentador eléctrico integrado",
      "Muros de lámina pintro blanco brillante de 3\" y piso SPC",
      "Sistema de aire acondicionado y chasis con 4 torres de nivelación"
    ],
    configuracionEn: [
      "Bunk beds for 4 people with mattresses",
      "Full bathroom with shower stall, sink, and toilet",
      "Kitchenette with sink and electric water heater",
      "3\" high-gloss white pintro insulated panels and SPC flooring",
      "Air conditioning system and chassis with 4 leveling jacks"
    ],
    dimensions: "6.00 × 2.50 × 3.38m",
    capacityEs: "4 personas",
    capacityEn: "4 people",
    weightEs: "1,000 kg",
    weightEn: "1,000 kg",
    loadEs: "1,500 kg",
    loadEn: "1,500 kg",
    pdfUrl: "/fichas-tecnicas/CMDBC-6M.pdf",
    image: "/images/models/cmdbc6m.webp?v=2027"
  },
  {
    slug: "cml6x16",
    modelCode: "CML-6X16",
    category: "sanitarios",
    modality: "solo_venta",
    badgeEs: "SANITARIO",
    badgeEn: "RESTROOM TRAILER",
    titleEs: "Remolque sanitario doble cabina | CML-6X16",
    titleEn: "Dual-Booth Restroom Trailer | CML-6X16",
    queEsEs: "Remolque sanitario móvil de dos cabinas independientes de alta resistencia e higiene.",
    queEsEn: "Dual independent station heavy-duty mobile restroom trailer for field hygiene.",
    operacionEs: "Servicios sanitarios higiénicos para cuadrillas en frentes de obra, eventos y campamentos móviles.",
    operacionEn: "Hygienic sanitary facilities for workforce crews on jobsites, events, and mobile camps.",
    configuracionEs: [
      "2 sanitarios y 2 lavabos en cabinas independientes",
      "2 extractores de aire y presurizador hidráulico",
      "Muros de lámina pintro blanco brillante de 3\"",
      "Piso laminado de SPC lavable de uso rudo",
      "2 puertas de aluminio con escaleras de acero antiderrapante y 4 gatos"
    ],
    configuracionEn: [
      "2 toilets and 2 sinks in independent private cubicles",
      "2 exhaust fans and water pressure booster pump",
      "3\" high-gloss white pintro insulated panels",
      "Heavy-duty washable SPC laminate flooring",
      "2 aluminum doors with non-slip steel steps and 4 leveling jacks"
    ],
    dimensions: "3.66 × 1.80 × 3.05m",
    capacityEs: "2 personas",
    capacityEn: "2 people",
    weightEs: "N/A",
    weightEn: "N/A",
    loadEs: "N/A",
    loadEn: "N/A",
    pdfUrl: "/fichas-tecnicas/CML-6X16.pdf",
    image: "/images/models/cml6x16.webp?v=2027"
  },
  {
    slug: "cm10m",
    modelCode: "CM-10M",
    category: "oficinas",
    modality: "venta_y_renta",
    badgeEs: "OFICINA",
    badgeEn: "COMMAND OFFICE",
    titleEs: "Oficina móvil de 10 metros | CM-10M",
    titleEn: "10-Meter Mobile Office | CM-10M",
    queEsEs: "Macro-oficina móvil de 10 metros para dirección de obra, coordinación técnica y sala de juntas.",
    queEsEn: "10-meter executive mobile office engineered for project direction, engineering meetings, and conference room.",
    operacionEs: "Dirección de obra, juntas técnicas multidisciplinarias, gerencia de proyecto y atención a clientes corporativos.",
    operacionEn: "Site management, multidisciplinary technical meetings, project coordination, and corporate client reception.",
    configuracionEs: [
      "Sala de juntas para 8 personas y estaciones técnicas de trabajo",
      "Medio baño privado con inodoro ecológico y lavamanos",
      "Muros de lámina pintro blanco brillante de 3\" y piso SPC",
      "Sistema de aire acondicionado tipo minisplit instalado",
      "Chasis doble eje de acero reforzado con 4 torres de nivelación"
    ],
    configuracionEn: [
      "8-person conference area and technical workstations",
      "Private half-bath with eco toilet and sink",
      "3\" high-gloss white pintro insulated panels and SPC flooring",
      "Factory-installed minisplit air conditioning system",
      "Dual-axle heavy-duty steel chassis with 4 leveling jacks"
    ],
    dimensions: "10.00 × 2.40 × 3.52m",
    capacityEs: "11 personas",
    capacityEn: "11 people",
    weightEs: "2,000 kg",
    weightEn: "2,000 kg",
    loadEs: "6,000 kg",
    loadEn: "6,000 kg",
    pdfUrl: "/fichas-tecnicas/CM-10M.pdf",
    image: "/images/models/cm10m.webp?v=2027"
  }
];

export default function ModelsCatalog({ products, categories }: ModelsCatalogProps) {
  const { t, language } = useLanguage();
  const { getModelMedia } = useCMSContent();
  const [showFullCatalog, setShowFullCatalog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (modelCode: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [modelCode]: !prev[modelCode],
    }));
  };

  const filteredFullList = products.filter((p) => {
    const matchesCategory =
      selectedCategory === "all" || p.category === selectedCategory;
    const matchesQuery =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.modelCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.dimensions.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="modelos" className="relative py-16 sm:py-24 bg-[#f5f5f7] text-[#1d1d1f] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Curated Section Header: Top 6 Modelos Destacados */}
        <FadeIn direction="up">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-capelton-green/12 text-capelton-green text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-capelton-green animate-pulse" />
              <span>{t("TOP 6 • MODELOS MÁS SOLICITADOS", "TOP 6 • FEATURED MODELS")}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111827] uppercase leading-[1.08] mb-3">
              {t("CONOCE NUESTROS MODELOS DESTACADOS", "EXPLORE OUR FEATURED MODELS")}
            </h2>
            <p className="text-sm sm:text-base text-[#515154] font-normal leading-relaxed">
              {t(
                "Dimensiones oficiales, capacidad sugerida y disponibilidad de venta o renta por unidad.",
                "Official exterior dimensions, suggested capacity, and purchase or rental availability by unit."
              )}
            </p>
          </div>
        </FadeIn>

        {/* Official Model Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-14">
          {OFFICIAL_CATALOG_MODELS.map((model, idx) => {
            const media = getModelMedia(model.slug);
            const rawImg = (media?.images && media.images.length > 0 ? media.images[0] : model.image);
            const imgSrc = rawImg.replace(/\.png(\?.*)?$/, ".webp$1");
            const badge = language === "en" ? model.badgeEn : model.badgeEs;
            const title = language === "en" ? model.titleEn : model.titleEs;
            const operacion = language === "en" ? model.operacionEn : model.operacionEs;
            const configuracion = language === "en" ? model.configuracionEn : model.configuracionEs;
            const customPdf = language === "en" ? (media?.technicalSheetUrlEn || media?.technicalSheetUrl) : media?.technicalSheetUrl;
            const effectivePdfUrl = customPdf || model.pdfUrl;
            const isSpecsInReview = !effectivePdfUrl;
            const capacity = isSpecsInReview
              ? t("Por confirmar", "Pending")
              : (language === "en" ? model.capacityEn : model.capacityEs);
            const weight = isSpecsInReview
              ? t("Por confirmar", "Pending")
              : (language === "en" ? model.weightEn : model.weightEs);
            const load = isSpecsInReview
              ? t("Por confirmar", "Pending")
              : (language === "en" ? model.loadEn : model.loadEs);
            const dimensions = isSpecsInReview
              ? t("En revisión técnica", "Specs in review")
              : model.dimensions;
            const isRentable = getModelModality(model) === "venta_y_renta";
            const modalityLabel = isRentable
              ? t("Venta y Renta", "Sale & Rental")
              : t("Solo Venta", "Sale Only");
            const isExpanded = !!expandedCards[model.modelCode];
            const quoteMessage =
              language === "en"
                ? `Hello, I would like to request a quote for model ${model.titleEn}.`
                : `Hola, me interesa cotizar el modelo ${model.titleEs}.`;
            const ventaMessage =
              language === "en"
                ? `Hello, I would like to buy model ${model.titleEn}.`
                : `Hola, me interesa información sobre la VENTA del modelo ${model.titleEs}.`;
            const rentaMessage =
              language === "en"
                ? `Hello, I would like to rent model ${model.titleEn}.`
                : `Hola, me interesa información sobre la RENTA del modelo ${model.titleEs}.`;
            const quoteHref = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(quoteMessage)}`;
            const ventaHref = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(ventaMessage)}`;
            const rentaHref = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(rentaMessage)}`;

            return (
              <FadeIn key={model.modelCode} delay={idx * 55} direction="up">
                <article className="group bg-white rounded-[26px] p-5 sm:p-6 flex flex-col justify-between border border-black/[0.07] hover:border-capelton-green/50 shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.09)] transition-all duration-300 h-full">
                  <div>
                    {/* Top Category & Clear Availability Modality Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="inline-flex items-center text-[11px] font-bold tracking-widest uppercase text-[#515154] bg-[#f5f5f7] px-2.5 py-1 rounded-full">
                        {badge}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${
                          isRentable
                            ? "bg-capelton-green/12 text-[#007a2c] border-capelton-green/35"
                            : "bg-[#111827] text-white border-[#111827]"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isRentable ? "bg-capelton-green" : "bg-white/80"
                          }`}
                        />
                        <span>{modalityLabel}</span>
                      </span>
                    </div>

                    {/* Prominent Unit Visual Stage */}
                    <Link
                      href={`/modelos/${model.slug}`}
                      className="block relative w-full h-52 sm:h-56 mb-4 overflow-hidden rounded-2xl bg-gradient-to-b from-[#edf0f4] via-[#f6f7f9] to-white border border-black/[0.05] group/img"
                    >
                      <Image
                        src={imgSrc}
                        alt={title}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 380px"
                        className="object-contain p-2 scale-[1.04] mix-blend-multiply transform motion-safe:group-hover/img:scale-110 transition-transform duration-500 filter drop-shadow-[0_12px_20px_rgba(0,0,0,0.08)]"
                      />
                    </Link>

                    {/* Official Product Name & Model Code */}
                    <h3 className="text-lg sm:text-[19px] font-bold tracking-tight text-[#111827] leading-snug mb-3.5 min-h-[2.9rem] flex items-center">
                      {title}
                    </h3>

                    {/* Quick Specs Grid: Official Exterior Dimensions + Homologated Suggested Capacity */}
                    <div className="grid grid-cols-2 gap-2.5 p-2.5 rounded-xl bg-[#f5f5f7] text-left text-xs mb-3">
                      <div className="p-2.5 rounded-lg bg-white border border-black/[0.04]">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#6e6e73] block">
                          {t("Dimensiones ext.", "Exterior dim.")}
                        </span>
                        <span className="font-extrabold text-[#111827] text-xs sm:text-[13px] block mt-0.5 tabular-nums">
                          {dimensions}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-white border border-black/[0.04]">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#6e6e73] block">
                          {t("Capacidad sugerida", "Suggested cap.")}
                        </span>
                        <span className="font-extrabold text-[#007a2c] text-xs sm:text-[13px] block mt-0.5">
                          {capacity}
                        </span>
                      </div>
                    </div>

                    {/* Accordion Toggle Button */}
                    <button
                      type="button"
                      onClick={() => toggleCard(model.modelCode)}
                      className="w-full mb-3.5 py-2 px-3 rounded-xl bg-[#fafafa] hover:bg-black/[0.04] border border-black/8 text-xs font-semibold text-[#1d1d1f] flex items-center justify-between transition-colors cursor-pointer select-none"
                      aria-expanded={isExpanded}
                    >
                      <span className="flex items-center gap-1.5 text-xs text-[#1d1d1f]">
                        <Sliders className="w-3.5 h-3.5 text-capelton-green" />
                        <span>
                          {isExpanded
                            ? t("Ocultar equipamiento y detalles", "Hide equipment & details")
                            : t("Ver equipamiento y operación", "View equipment & operation")}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#86868b] transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-capelton-green" : ""
                        }`}
                      />
                    </button>

                    {/* Accordion Content */}
                    {isExpanded && (
                      <div className="space-y-3 pt-1 pb-3 text-left">
                        <div className="p-3 rounded-xl bg-[#fafafa] border border-black/6">
                          <div className="flex items-center gap-1.5 mb-1">
                            <Compass className="w-3.5 h-3.5 text-capelton-green" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#515154]">
                              {t("OPERACIÓN RECOMENDADA", "RECOMMENDED OPERATION")}
                            </span>
                          </div>
                          <p className="text-xs text-[#3a3a3c] leading-relaxed">
                            {operacion}
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <Sliders className="w-3.5 h-3.5 text-capelton-green" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6e6e73]">
                              {t("CONFIGURACIÓN DE SERIE", "STANDARD CONFIGURATION")}
                            </span>
                          </div>
                          <ul className="space-y-1.5">
                            {configuracion.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-2 text-xs text-[#515154] leading-snug">
                                <Check className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#f5f5f7] border border-black/6 flex items-center justify-between text-xs">
                          <span className="text-[10px] uppercase font-bold text-[#6e6e73]">
                            {t("Peso / Carga", "Weight / Load")}
                          </span>
                          <span className="font-bold text-black text-xs">
                            {isSpecsInReview ? t("Por confirmar", "Pending") : (weight === "N/A" ? "N/A" : `${weight} / ${load}`)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons: Ver modelo + (VENTA / RENTA para Venta y Renta, o Cotizar este modelo para Solo Venta) */}
                  <div className="space-y-2 pt-3 border-t border-black/6 mt-auto">
                    <Link
                      href={`/modelos/${model.slug}`}
                      className="w-full py-2.5 px-4 rounded-full text-xs font-bold text-[#111827] bg-[#f5f5f7] hover:bg-[#111827] hover:text-white transition-all border border-black/10 flex items-center justify-center gap-1.5 group/details cursor-pointer"
                      title={t("Ver modelo y ficha técnica", "View Model & Spec Sheet")}
                    >
                      <span>{t("Ver modelo", "View Model")}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#6e6e73] group-hover/details:text-white transition-colors" />
                    </Link>

                    {isRentable ? (
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={ventaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-department="ventas"
                          data-tracking-context={`catalog_venta_${model.modelCode}`}
                          onClick={() => trackWhatsAppClick("ventas", `catalog_venta_${model.modelCode}`)}
                          className="w-full py-2.5 px-3 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white text-xs font-extrabold tracking-wide transition-all shadow-sm flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                          <span>{t("VENTA", "BUY")}</span>
                        </a>
                        <a
                          href={rentaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-department="rentas"
                          data-tracking-context={`catalog_renta_${model.modelCode}`}
                          onClick={() => trackWhatsAppClick("rentas", `catalog_renta_${model.modelCode}`)}
                          className="w-full py-2.5 px-3 rounded-full bg-[#111827] hover:bg-black text-white border border-neutral-800 text-xs font-extrabold tracking-wide transition-all shadow-sm flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                          <span>{t("RENTA", "RENT")}</span>
                        </a>
                      </div>
                    ) : (
                      <a
                        href={quoteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-department="ventas"
                        data-tracking-context={`catalog_${model.modelCode}`}
                        onClick={() => trackWhatsAppClick("ventas", `catalog_${model.modelCode}`)}
                        className="w-full py-2.5 px-4 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white text-xs font-extrabold transition-all shadow-sm flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>{t("Cotizar este modelo", "Quote This Model")}</span>
                      </a>
                    )}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        {/* Collapsible Full Catalog Controller - ONLY for Mexico (Spanish) */}
        {language === "es" && (
          <FadeIn direction="up" delay={80}>
            <div className="text-center pt-2">
              {!showFullCatalog ? (
                <button
                  onClick={() => setShowFullCatalog(true)}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold text-[#111827] bg-white hover:bg-[#111827] hover:text-white border border-black/10 transition-all duration-300 shadow-xs cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>
                    {t(
                      `Explorar el catálogo completo (${products.length} configuraciones)`,
                      `Explore full catalog (${products.length} configurations)`
                    )}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div className="pt-8 border-t border-black/5 animate-fade-in text-left">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-semibold text-black">
                        {t("Catálogo Completo", "Complete Catalog")}
                      </h3>
                      <p className="text-xs text-[#6e6e73]">
                        {filteredFullList.length}{" "}
                        {t("configuraciones encontradas", "configurations found")}
                      </p>
                    </div>
                    <button
                      onClick={() => setShowFullCatalog(false)}
                      className="text-xs font-semibold text-[#6e6e73] hover:text-black underline cursor-pointer"
                    >
                      {t("Ocultar catálogo completo", "Hide complete catalog")}
                    </button>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                        selectedCategory === "all"
                          ? "bg-black text-white"
                          : "bg-white text-[#6e6e73] hover:text-black border border-black/8"
                      }`}
                    >
                      {t("Todos", "All")} ({products.length})
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                          selectedCategory === cat.id
                            ? "bg-capelton-green text-white font-bold"
                            : "bg-white text-[#6e6e73] hover:text-black border border-black/8"
                        }`}
                      >
                        {t(cat.name)} ({cat.modelsCount})
                      </button>
                    ))}
                  </div>

                  {/* Grid of All Models */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredFullList.map((m) => {
                      const rentable = getModelModality(m) === "venta_y_renta";
                      return (
                        <Link
                          key={m.id}
                          href={`/modelos/${m.slug}`}
                          className="p-6 rounded-2xl bg-white hover:shadow-md border border-black/6 transition-all flex items-center justify-between group"
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] uppercase font-bold text-[#86868b]">
                                {t(m.categoryName)}
                              </span>
                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                  rentable
                                    ? "bg-capelton-green/12 text-[#007a2c]"
                                    : "bg-neutral-900 text-white"
                                }`}
                              >
                                {rentable ? "Venta y Renta" : "Solo Venta"}
                              </span>
                            </div>
                            <h4 className="text-base font-semibold text-black group-hover:text-capelton-green transition-colors">
                              {m.title}
                            </h4>
                            <p className="text-xs text-[#6e6e73] mt-1">{m.dimensions}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#86868b] group-hover:text-black group-hover:translate-x-1 transition-all shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
