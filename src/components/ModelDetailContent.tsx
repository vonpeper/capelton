"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Box,
  Users,
  CheckCircle2,
  Eye,
  MessageCircle,
  ChevronRight,
  AlertTriangle,
  Truck,
  SlidersHorizontal,
  ArrowDown,
  ShieldCheck,
} from "lucide-react";
import { ProductModel } from "@/lib/types";
import { getTechnicalSheetDetails, COMMERCIAL_WHATSAPP_NUMBER } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import SciFiHeading from "@/components/SciFiHeading";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { usePdfViewer } from "@/context/PdfViewerContext";
import { trackWhatsAppClick } from "@/lib/analytics";
import { getModelModality } from "@/lib/modality";

interface ModelDetailContentProps {
  product: ProductModel;
  related: ProductModel[];
}

const DEFAULT_FEATURES_ES = [
  "Estructura de acero con soldadura reforzada en chasis, bastidor y flecha.",
  "Muros de lámina pintro de 3” con panel aislado y acabado interior blanco brillante.",
  "Instalación eléctrica bajo especificación NOM con centro de carga y contactos 127 V.",
  "Lámparas LED empotradas de alta eficiencia lumínica.",
  "Ventanas de aluminio abatibles y puerta de acceso con cerradura de seguridad.",
  "Preparación e instalación integrada para sistema de aire acondicionado tipo Minisplit.",
  "Piso laminado de SPC (aleación de minerales y PVC) de alto tránsito.",
  "Escalera de acero con huella antiderrapante y torres de nivelación para sitio.",
];

const DEFAULT_FEATURES_EN = [
  "Heavy-duty structural steel framing with reinforced chassis, subfloor, and trailer tongue.",
  "3-inch pre-painted steel insulated wall panels with gloss white interior finish.",
  "Certified electrical installation complying with NOM standards and 120V receptacles.",
  "Recessed high-efficiency perimeter LED lighting fixtures.",
  "Aluminum awning windows and heavy-duty entry door with safety hardware.",
  "Integrated structural and electrical setup for Minisplit air conditioning.",
  "SPC rigid core flooring engineered for high foot traffic and jobsite durability.",
  "Slip-resistant steel access stairs and perimeter leveling stands for solid positioning.",
];

const RAW_KEYWORD_FILTERS = [
  "_blk", ".blk", "vista_", "vista", "planta", "ficha técnica", "ficha tecnica",
  "cm_", "cm-", "plano", "blueprint"
];

function isRawFeature(f: string): boolean {
  const lower = f.toLowerCase().trim();
  return RAW_KEYWORD_FILTERS.some((k) => lower.includes(k)) || lower.length < 5;
}

const FEATURE_TRANSLATIONS: Record<string, string> = {
  "sistema de aire acondicionado": "Air conditioning system",
  "luminarias led": "LED lighting fixtures",
  "muros de lámina pintro": "Pre-painted steel sheet walls",
  "muros de lámina pintro de 3\"": "3\" Pre-painted insulated steel wall panels",
  "muros termoacústicos pintro blanco brillante de 3\"": "3\" High-gloss white pintro insulated panels",
  "ventanas de aluminio": "Anodized aluminum windows",
  "ventanas de aluminio corredizas": "Sliding aluminum windows",
  "4 ventanas de aluminio abatibles": "4 Aluminum awning windows",
  "6 ventanas de aluminio abatibles": "6 Aluminum awning windows",
  "sanitario completo": "Full private restroom",
  "1/2 baño privado con inodoro ecológico y lavabo": "Private 1/2 bath with eco toilet and sink",
  "lavamanos y regadera": "Sink and shower module",
  "mesa y bancas integradas": "Integrated industrial table and benches",
  "cocina con tarja": "Kitchenette with stainless steel sink",
  "instalación eléctrica nom": "NOM-certified electrical installation",
  "contactos 127v": "127V standard electrical outlets",
  "contactos 127v e iluminación led": "127V electrical outlets and LED lighting",
  "lámparas led": "Energy-efficient LED lighting",
  "piso de vinil uso rudo": "Heavy-duty vinyl flooring",
  "piso laminado de spc": "High-durability SPC rigid-core flooring",
  "piso laminado de spc y sistema de aire acondicionado": "SPC laminate flooring and air conditioning system",
  "piso laminado de spc y preparación para minisplit": "SPC laminate flooring and minisplit prep",
  "puerta de seguridad": "High-security exterior door",
  "puerta de aluminio": "Heavy-duty exterior aluminum door",
  "puerta con chapa": "Exterior door with deadbolt lock",
  "estructura de acero": "Reinforced structural steel frame",
  "chasis de acero": "Heavy-duty steel chassis",
  "chasis de acero con 4 torres de nivelación y escalera antiderrapante": "Steel chassis with 4 leveling jacks and non-slip stairs",
  "chasis de acero doble eje, 4 torres de nivelación y 6 ventanas": "Dual-axle steel chassis, 4 leveling jacks, and 6 awning windows",
  "escalera de acero antiderrapante": "Non-slip structural steel stairs",
  "gato mecánico": "Mechanical leveling jack",
  "4 torres de nivelación": "4 Heavy-duty leveling jacks",
  "2 ejes": "Dual heavy-duty axles",
  "eje sencillo": "Single heavy-duty axle",
  "luces de navegación": "Highway clearance navigation lights",
  "extractor de aire": "Industrial air exhaust fan",
  "barra de servicio": "Stainless steel serving counter",
  "aire acondicionado": "HVAC mini-split air conditioning",
  "piso de spc": "Heavy-duty SPC moisture-resistant flooring",
  "mesas de trabajo": "Built-in workstations",
  "4 mesas de trabajo": "4 Built-in workstations",
  "4 mesas de trabajo en melamina negra (mdf 15 mm)": "4 Black melamine workstations (15mm MDF)",
  "escritorio integrado": "Integrated executive desk",
  "escritorio de melamina negra (mdf 15 mm) con repisa": "15mm Black melamine desk with utility shelf",
  "ventana corrediza de servicio de aluminio": "Aluminum sliding service window",
  "cancelería de aluminio": "Heavy-duty aluminum framing",
  "centro de carga": "Certified electrical load center",
  "contactos eléctricos": "Standard electrical duplex outlets",
};

export default function ModelDetailContent({
  product,
  related,
}: ModelDetailContentProps) {
  const { t, language } = useLanguage();
  const { getModelMedia } = useCMSContent();
  const { openPdfViewer } = usePdfViewer();

  const media = getModelMedia(product.slug) as
    | (ReturnType<typeof getModelMedia> & { realPhotos?: string[] })
    | undefined;
  const images = media?.images && media.images.length > 0 ? media.images : product.images;
  const realPhotos =
    media?.realPhotos && media.realPhotos.length > 0
      ? media.realPhotos
      : product.realPhotos || [];
  const blueprintUrl = media?.blueprintUrl !== undefined ? media.blueprintUrl : product.blueprintUrl;

  const categoryName = t(product.categoryName);
  const modality = getModelModality(product);
  const isRentable = modality === "venta_y_renta";

  const sheetDetails = useMemo(() => {
    return getTechnicalSheetDetails(
      product.slug,
      language,
      media?.technicalSheetUrl,
      media?.technicalSheetUrlEn
    );
  }, [product.slug, language, media?.technicalSheetUrl, media?.technicalSheetUrlEn]);

  const filteredRelated = related;

  const displayFeatures = useMemo(() => {
    const rawClean = (product.features || []).filter((f) => !isRawFeature(f));
    if (rawClean.length >= 4) {
      return rawClean.map((feat) => {
        if (language === "en") {
          const lower = feat.toLowerCase().trim();
          return FEATURE_TRANSLATIONS[lower] || t(feat);
        }
        return feat;
      });
    }
    return language === "en" ? DEFAULT_FEATURES_EN : DEFAULT_FEATURES_ES;
  }, [product.features, language, t]);

  const topIncludedEquipment = displayFeatures.slice(0, 4);

  const displayDimensions = useMemo(() => {
    if (language === "en" && product.slug === "cm6m") {
      return "20'-0\" × 8'-0\" × 11'-1\" ft (6.10 × 2.44 × 3.38m)";
    }
    if (language === "en" && product.slug === "cm8m") {
      return "28'-0\" × 8'-0\" × 11'-2\" ft (8.00 × 2.50 × 3.42m)";
    }
    if (language === "en" && product.slug === "cm10m") {
      return "33'-0\" × 8'-0\" × 11'-7\" ft (10.00 × 2.40 × 3.52m)";
    }
    if (language === "en" && product.slug === "cmv6m2") {
      return "8'-0\" × 8'-0\" × 8'-2\" ft (2.44 × 2.44 × 2.50m)";
    }
    return product.dimensions;
  }, [product.slug, product.dimensions, language]);

  const formattedCapacity = useMemo(() => {
    if (product.slug === "cm6m") {
      return language === "en" ? "7 People" : "7 personas";
    }
    if (product.slug === "cm8m") {
      return language === "en" ? "9 People" : "9 personas";
    }
    if (product.slug === "cm10m") {
      return language === "en" ? "11 People" : "11 personas";
    }
    if (language === "en") {
      if (product.slug === "cmv6m2") {
        return "1 to 2 People (Security)";
      }
      return product.peopleCapacity
        .replace(/personas/gi, "people")
        .replace(/persona/gi, "person")
        .replace(/\ba\b/gi, "to")
        .replace(/\bA\b/g, "to");
    }
    return product.peopleCapacity;
  }, [product.peopleCapacity, product.slug, language]);

  const formattedLoad = useMemo(() => {
    if (product.loadCapacity === "N/A") {
      return "N/A";
    }
    if (language === "en") {
      if (product.loadCapacity.toLowerCase() === "suspensión") {
        return "Certified Suspension";
      }
    }
    return product.loadCapacity;
  }, [product.loadCapacity, language]);

  const displayTitle =
    language === "en" ? product.titleEn || product.title : product.title;

  const waSaleUrl = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    language === "en"
      ? `Hello, I am interested in PURCHASING model ${displayTitle} (${product.modelCode}).`
      : `Hola, me interesa cotizar la VENTA (compra) del modelo ${displayTitle}.`
  )}`;

  const waRentUrl = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    language === "en"
      ? `Hello, I am interested in RENTING model ${displayTitle} (${product.modelCode}).`
      : `Hola, me interesa cotizar la RENTA del modelo ${displayTitle}.`
  )}`;

  const waAvailabilityUrl = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    language === "en"
      ? `Hello, I would like to check availability and delivery times for model ${displayTitle} (${product.modelCode}).`
      : `Hola, quiero consultar disponibilidad y tiempos de entrega del modelo ${displayTitle}.`
  )}`;

  return (
    <article className="min-h-screen bg-white text-[#1d1d1f] pt-20 pb-20">
      {/* Compact Sticky Secondary Model Bar */}
      <div className="sticky top-[61px] z-30 bg-white/95 backdrop-blur-xl border-b border-black/8 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-xs sm:text-sm font-bold text-[#1d1d1f] shrink-0">
              {product.modelCode}
            </span>
            <span className="hidden sm:inline-block text-[11px] text-[#6e6e73] font-medium border-l border-black/10 pl-2.5 truncate">
              {displayDimensions}
            </span>
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shrink-0 border ${
                isRentable
                  ? "bg-capelton-green/10 text-capelton-darkgreen border-capelton-green/25"
                  : "bg-[#111827] text-white border-[#111827]"
              }`}
            >
              {isRentable
                ? t("Venta y Renta", "Sale & Rental")
                : t("Solo Venta", "Sale Only")}
            </span>
          </div>

          <a
            href={waSaleUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("ventas", `detail_sticky_${product.modelCode}`)}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wide text-white bg-capelton-green hover:bg-capelton-darkgreen transition-colors shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white" />
            <span>{t("Cotizar", "Quote")}</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        {/* Breadcrumb */}
        <nav className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs text-[#6e6e73] mb-5">
          <Link href="/" className="hover:text-black transition-colors">
            {t("Inicio", "Home")}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/#catalogo" className="hover:text-black transition-colors">
            {t("Catálogo", "Catalog")}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/categorias/${product.category}`} className="hover:text-black transition-colors">
            {categoryName}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-black font-semibold">{product.modelCode}</span>
        </nav>

        {/* Above-the-Fold Product Hero: Gallery (Left) + Fast Commercial Block & CTA Hierarchy (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-16">
          {/* Interactive Real-First Photo & Technical Gallery (Col 7) */}
          <div className="lg:col-span-7">
            <ProductGallery
              images={images}
              realPhotos={realPhotos}
              modelCode={product.modelCode}
              title={product.title}
              blueprintUrl={blueprintUrl}
            />
          </div>

          {/* Commercial Summary Block + Exact CTA Hierarchy (Col 5) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/[0.05] text-[#4b5563]">
                  {categoryName}
                </span>
                {/* 5. Available Modalities */}
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                    isRentable
                      ? "bg-capelton-green/10 text-capelton-darkgreen border-capelton-green/25"
                      : "bg-[#111827] text-white border-[#111827]"
                  }`}
                >
                  <ShieldCheck className="w-3 h-3" />
                  <span>
                    {isRentable
                      ? t("Modalidad: Venta y Renta", "Available: Sale & Rental")
                      : t("Modalidad: Solo Venta", "Available: Factory Sale Only")}
                  </span>
                </span>
              </div>

              <SciFiHeading
                text={displayTitle}
                as="h1"
                className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#111827] tracking-tight leading-[1.15]"
                align="left"
              />
              <p className="text-xs sm:text-sm text-[#4b5563] mt-2 leading-relaxed">
                {language === "en" ? product.taglineEn || product.tagline : product.tagline}
              </p>
            </div>

            {/* 6 Key Commercial & Technical Data Points (Visible Above the Fold) */}
            <div className="rounded-2xl bg-[#f8f9fa] border border-black/8 p-4 space-y-3.5">
              {/* 1. Dimensions + 2. Suggested Capacity */}
              <div className="grid grid-cols-2 gap-3 pb-3 border-b border-black/8">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#6b7280] mb-0.5">
                    <Box className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>{t("Dimensiones ext.", "Exterior dims")}</span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-[#111827] leading-snug">
                    {displayDimensions}
                  </p>
                  <p className="text-[11px] text-[#6b7280] mt-0.5">
                    {t("Tara", "Weight")}: {product.weight} · {t("Carga", "Load")}: {formattedLoad}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#6b7280] mb-0.5">
                    <Users className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                    <span>{t("Capacidad sugerida", "Suggested capacity")}</span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-capelton-green leading-snug">
                    {formattedCapacity}
                  </p>
                  <p className="text-[10px] text-[#6b7280] mt-0.5 leading-tight">
                    {t(
                      "Sujeto a distribución y mobiliario elegido.",
                      "Subject to interior layout and furnishings."
                    )}
                  </p>
                </div>
              </div>

              {/* 3. Included Standard Equipment */}
              <div className="pb-3 border-b border-black/8">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]">
                    {t("Equipamiento incluido", "Included equipment")}
                  </span>
                  <a
                    href="#equipamiento-serie"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-capelton-darkgreen hover:underline"
                  >
                    <span>{t("Ver completo", "See all")}</span>
                    <ArrowDown className="w-3 h-3" />
                  </a>
                </div>
                <ul className="grid grid-cols-1 gap-1.5">
                  {topIncludedEquipment.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[#374151] leading-snug"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. Customization Options & 6. General Delivery Terms */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-start gap-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#111827] block">
                      {t("Personalización", "Customization")}
                    </span>
                    <span className="text-[11px] text-[#4b5563] leading-snug block">
                      {t(
                        "Distribución interior, clima, mobiliario y accesorios a la medida.",
                        "Interior layout, HVAC, furnishings, and finishes tailored to order."
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Truck className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#111827] block">
                      {t("Condiciones de entrega", "Delivery terms")}
                    </span>
                    <span className="text-[11px] text-[#4b5563] leading-snug block">
                      {t(
                        "Envíos nacionales sujetos a confirmación según modelo y destino.",
                        "Nationwide delivery confirmed by unit availability and destination."
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Exact Simplified Commercial CTA Hierarchy */}
            <div className="space-y-2.5 pt-1" data-testid="model-cta-group">
              <div className={`grid gap-2.5 ${isRentable ? "grid-cols-2" : "grid-cols-1"}`}>
                {/* Primary CTA: VENTA */}
                <a
                  href={waSaleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tracking-context={`detail_cta_venta_${product.modelCode}`}
                  onClick={() => trackWhatsAppClick("ventas", `detail_venta_${product.modelCode}`)}
                  className="w-full py-3.5 px-4 rounded-full text-sm font-extrabold uppercase tracking-wider text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(0,177,64,0.28)]"
                >
                  <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                  <span>{language === "en" ? "BUY" : "VENTA"}</span>
                </a>

                {/* Alternate Equal-Weight CTA: RENTA (Visible only when model is rentable) */}
                {isRentable && (
                  <a
                    href={waRentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-tracking-context={`detail_cta_renta_${product.modelCode}`}
                    onClick={() => trackWhatsAppClick("rentas", `detail_renta_${product.modelCode}`)}
                    className="w-full py-3.5 px-4 rounded-full text-sm font-extrabold uppercase tracking-wider text-white bg-[#111827] hover:bg-neutral-800 border border-black/15 transition-all flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(17,24,39,0.22)]"
                  >
                    <MessageCircle className="w-4 h-4 text-capelton-green shrink-0" />
                    <span>{language === "en" ? "RENT" : "RENTA"}</span>
                  </a>
                )}
              </div>

              {/* Smaller Secondary Action: CONSULTAR DISPONIBILIDAD */}
              <a
                href={waAvailabilityUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking-context={`detail_cta_disponibilidad_${product.modelCode}`}
                onClick={() => trackWhatsAppClick("ventas", `detail_disponibilidad_${product.modelCode}`)}
                className="w-full py-2.5 px-4 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wide text-[#374151] bg-black/[0.04] hover:bg-black/[0.08] border border-black/10 transition-colors flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                <span>
                  {language === "en" ? "CHECK AVAILABILITY" : "CONSULTAR DISPONIBILIDAD"}
                </span>
              </a>

              {/* Technical Spec Sheet Section (Non-Blocking Support Utility) */}
              {sheetDetails.url ? (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      openPdfViewer(
                        sheetDetails.url!,
                        `Ficha Técnica Oficial • ${product.modelCode}`,
                        product.modelCode
                      )
                    }
                    className="w-full py-2.5 rounded-full text-xs font-semibold text-[#1d1d1f] bg-white hover:bg-black/[0.04] border border-black/10 transition-colors flex items-center justify-center gap-2 text-center cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-capelton-green" />
                    <span>{language === "en" ? sheetDetails.buttonTextEn : sheetDetails.buttonTextEs}</span>
                  </button>

                  {language === "en" && sheetDetails.variantSheets && sheetDetails.variantSheets.length > 1 && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-[#f5f5f7] border border-black/5 text-left">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#86868b] block mb-2">
                        All Available 8×20 Layout Submittals (PDF):
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {sheetDetails.variantSheets.map((v, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              openPdfViewer(
                                v.url,
                                `${product.modelCode} Submittal • ${v.labelEn}`,
                                product.modelCode
                              )
                            }
                            className="text-[11px] font-medium text-[#0066cc] hover:underline flex items-center gap-1.5 py-0.5 text-left cursor-pointer"
                          >
                            <Eye className="w-3 h-3 text-capelton-green shrink-0" />
                            <span className="truncate">{v.labelEn}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : sheetDetails.status === "pending_review" ? (
                <div className="pt-1">
                  <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                      <span className="text-xs font-bold text-amber-900">
                        {language === "en" ? sheetDetails.badgeEn : sheetDetails.badgeEs}
                      </span>
                    </div>
                    <p className="text-[11px] text-amber-800 leading-relaxed mb-2.5">
                      {language === "en"
                        ? sheetDetails.discrepancyNoteEn
                        : sheetDetails.discrepancyNoteEs ||
                          "Las especificaciones y dimensiones de este modelo se encuentran en proceso de validación con el departamento de Ingeniería."}
                    </p>
                    <a
                      href={`https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        language === "en"
                          ? `Hello, I would like to request technical specifications for model ${product.modelCode}`
                          : `Hola, deseo solicitar la ficha técnica validada con Ingeniería para el modelo ${product.modelCode}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick("ventas", `pending_sheet_${product.modelCode}`)}
                      className="w-full py-2 rounded-full text-xs font-bold text-amber-900 bg-amber-200/60 hover:bg-amber-200 transition-colors flex items-center justify-center gap-2 text-center"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-amber-900" />
                      <span>{language === "en" ? sheetDetails.buttonTextEn : sheetDetails.buttonTextEs}</span>
                    </a>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Full Standard Equipment and Finishes List */}
        <section
          id="equipamiento-serie"
          className="bg-[#fbfbfd] border border-black/8 rounded-3xl p-6 sm:p-10 mb-16 scroll-mt-28"
        >
          <div className="max-w-2xl mb-6">
            <span className="text-xs uppercase font-bold tracking-widest text-capelton-green block mb-1.5">
              {t("Especificación Constructiva", "Constructive Specification")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f]">
              {t("Equipamiento e Ingeniería de Serie", "Standard Equipment & Engineering")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {displayFeatures.map((feat, i) => (
              <div
                key={i}
                className="p-4 sm:p-5 rounded-2xl bg-white border border-black/8 flex items-start gap-3 shadow-xs hover:border-capelton-green/35 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-medium text-[#374151] leading-relaxed">
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {filteredRelated.length > 0 && (
          <div>
            <div className="flex items-center justify-between gap-4 mb-6">
              <h3 className="text-xl sm:text-2xl font-bold text-[#1d1d1f]">
                {t("Otros Modelos en", "Other Models in")} {categoryName}
              </h3>
              <Link
                href="/#catalogo"
                className="text-xs font-bold text-capelton-green hover:underline flex items-center gap-1 shrink-0"
              >
                <span>{t("Ver catálogo completo", "View complete catalog")}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredRelated.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
