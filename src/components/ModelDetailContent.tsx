"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Box,
  Scale,
  Users,
  Weight,
  CheckCircle2,
  FileText,
  Eye,
  MessageCircle,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import { ProductModel } from "@/lib/types";
import { products, getTechnicalSheetDetails, CONTACT_INFO } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import SciFiHeading from "@/components/SciFiHeading";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { usePdfViewer } from "@/context/PdfViewerContext";
import { trackWhatsAppClick } from "@/lib/analytics";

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
  "piso de spc": "Heavy-duty SPC waterproof flooring",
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

  const media = getModelMedia(product.slug);
  const images = media?.images && media.images.length > 0 ? media.images : product.images;
  const blueprintUrl = media?.blueprintUrl !== undefined ? media.blueprintUrl : product.blueprintUrl;

  const categoryName = t(product.categoryName);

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

  const whatsappSaleMessage = encodeURIComponent(
    language === "en"
      ? `Hello, I want to quote the PURCHASE of model ${product.titleEn || product.title || product.modelCode}`
      : `Hola, quiero cotizar la VENTA del modelo ${product.title || product.modelCode}`
  );

  const whatsappRentMessage = encodeURIComponent(
    language === "en"
      ? `Hello, I want to quote the RENTAL of model ${product.titleEn || product.title || product.modelCode}`
      : `Hola, quiero cotizar la RENTA del modelo ${product.title || product.modelCode}`
  );

  return (
    <article className="min-h-screen bg-white text-[#1d1d1f] pt-24 pb-20">
      {/* Sticky Secondary Product Bar */}
      <div className="sticky top-[61px] z-40 bg-white/90 backdrop-blur-xl border-b border-black/8 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-[#1d1d1f]">{product.modelCode}</span>
            <span className="hidden sm:inline-block text-[11px] text-[#6e6e73] font-medium border-l border-black/10 pl-3">
              {language === "en" && product.slug === "cm6m"
                ? "20×8×11'-1\" ft (6.10×2.44×3.38m)"
                : language === "en" && product.slug === "cm8m"
                ? "28×8×11'-2\" ft (8.00×2.50×3.42m)"
                : language === "en" && product.slug === "cm10m"
                ? "33×8×11'-7\" ft (10.00×2.40×3.52m)"
                : language === "en" && product.slug === "cmv6m2"
                ? "8×8×8'-2\" ft (2.44×2.44×2.50m)"
                : product.dimensions}
            </span>
            <span className="hidden md:inline-block text-[10px] font-semibold text-capelton-green bg-capelton-green/10 border border-capelton-green/20 px-2 py-0.5 rounded-full">
              {categoryName}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#6e6e73] mb-8">
          <Link href="/" className="hover:text-black transition-colors">
            {t("Inicio", "Home")}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/#modelos" className="hover:text-black transition-colors">
            {t("Modelos", "Models")}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/categorias/${product.category}`} className="hover:text-black transition-colors">
            {categoryName}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-black font-semibold">{product.modelCode}</span>
        </nav>

        {/* Hero Section of Product */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Interactive Multi-Angle Product Gallery (Col 7) */}
          <div className="lg:col-span-7">
            <ProductGallery
              images={images}
              modelCode={product.modelCode}
              title={product.title}
              blueprintUrl={blueprintUrl}
            />
          </div>

          {/* Product Specifications & Order CTA (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <SciFiHeading
                text={product.modelCode}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black tracking-tight leading-tight"
                align="left"
                showLaser={false}
                showHudTag={false}
              />
              <p className="text-sm text-[#515154] mt-3 leading-relaxed">
                {language === "en" ? (product.taglineEn || product.tagline) : product.tagline}
              </p>
            </div>

            {/* Metric Grid */}
            <div>
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-black/8">
                <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/8">
                  <div className="flex items-center gap-2 text-[#6e6e73] text-xs mb-1">
                    <Box className="w-3.5 h-3.5 text-capelton-green" />
                    <span>{t("Dimensiones", "Dimensions")}</span>
                  </div>
                  <span className="text-base font-bold text-black">
                    {language === "en" && product.slug === "cm6m"
                      ? "20'-0\" × 8'-0\" × 11'-1\" ft (6.10 × 2.44 × 3.38m)"
                      : language === "en" && product.slug === "cm8m"
                      ? "28'-0\" × 8'-0\" × 11'-2\" ft (8.00 × 2.50 × 3.42m)"
                      : language === "en" && product.slug === "cm10m"
                      ? "33'-0\" × 8'-0\" × 11'-7\" ft (10.00 × 2.40 × 3.52m)"
                      : language === "en" && product.slug === "cmv6m2"
                      ? "8'-0\" × 8'-0\" × 8'-2\" ft (2.44 × 2.44 × 2.50m)"
                      : product.dimensions}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/8">
                  <div className="flex items-center gap-2 text-[#6e6e73] text-xs mb-1">
                    <Scale className="w-3.5 h-3.5 text-capelton-green" />
                    <span>{t("Peso Neto", "Net Weight")}</span>
                  </div>
                  <span className="text-base font-bold text-black">
                    {product.weight === "N/A"
                      ? t("N/A (Según equipamiento)", "N/A (Per equipment)")
                      : product.weight}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/8">
                  <div className="flex items-center gap-2 text-[#6e6e73] text-xs mb-1">
                    <Weight className="w-3.5 h-3.5 text-capelton-green" />
                    <span>{t("Carga Máxima", "Max Load Capacity")}</span>
                  </div>
                  <span className="text-base font-bold text-black">
                    {formattedLoad}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/8">
                  <div className="flex items-center gap-2 text-[#6e6e73] text-xs mb-1">
                    <Users className="w-3.5 h-3.5 text-capelton-green" />
                    <span>{t("Aforo", "Capacity")}</span>
                  </div>
                  <span className="text-base font-bold text-capelton-green">
                    {formattedCapacity}
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-[#86868b] mt-2 italic">
                {t(
                  "Nota: La capacidad de usuarios y distribución puede variar según la configuración interior y mobiliario seleccionado.",
                  "Note: User capacity and layout may vary depending on the chosen interior configuration and furnishings."
                )}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 pt-2">
              <a
                href={`${CONTACT_INFO.ventas.waLink}?text=${whatsappSaleMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("ventas", `detail_main_${product.modelCode}`)}
                className="w-full py-3.5 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(0,177,64,0.3)]"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{language === "en" ? "Quote This Model" : "Cotizar este modelo"}</span>
              </a>

              <a
                href={`${CONTACT_INFO.rentas.waLink}?text=${whatsappRentMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("rentas", `detail_main_${product.modelCode}`)}
                className="w-full py-3.5 rounded-full text-xs font-bold text-black bg-black/[0.04] hover:bg-black/[0.08] border border-black/10 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-capelton-green" />
                <span>{language === "en" ? "Request Rental Scheme" : "Solicitar Esquema de Renta"}</span>
              </a>

              {/* Technical Spec Sheet Section */}
              {sheetDetails.url ? (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      openPdfViewer(
                        sheetDetails.url!,
                        `Ficha Técnica Oficial • ${product.modelCode}`,
                        product.modelCode
                      )
                    }
                    className="w-full py-3 rounded-full text-xs font-semibold text-[#1d1d1f] bg-black/[0.03] hover:bg-black/[0.07] border border-black/8 transition-colors flex items-center justify-center gap-2 text-center cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-capelton-green" />
                    <span>{language === "en" ? sheetDetails.buttonTextEn : sheetDetails.buttonTextEs}</span>
                  </button>

                  {/* Available US Submittal Variants */}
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
                <div className="pt-2">
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                      <span className="text-xs font-bold text-amber-900">
                        {language === "en" ? sheetDetails.badgeEn : sheetDetails.badgeEs}
                      </span>
                    </div>
                    <p className="text-[11px] text-amber-800 leading-relaxed mb-3">
                      {language === "en"
                        ? sheetDetails.discrepancyNoteEn
                        : (sheetDetails.discrepancyNoteEs || "Las especificaciones y dimensiones de este modelo se encuentran en proceso de revisión y validación oficial por el departamento de Ingeniería.")}
                    </p>
                    <a
                      href={`${CONTACT_INFO.ventas.waLink}?text=${encodeURIComponent(
                        language === "en"
                          ? `Hello, I would like to request technical CAD submittals and specifications for model ${product.modelCode}`
                          : `Hola, deseo solicitar la ficha técnica validada con Ingeniería para el modelo ${product.modelCode}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick("ventas", `pending_sheet_${product.modelCode}`)}
                      className="w-full py-2.5 rounded-full text-xs font-bold text-amber-900 bg-amber-200/60 hover:bg-amber-200 transition-colors flex items-center justify-center gap-2 text-center"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-amber-900" />
                      <span>{language === "en" ? sheetDetails.buttonTextEn : sheetDetails.buttonTextEs}</span>
                    </a>
                  </div>
                </div>
              ) : null}

              {/* Reference Note for CM-10M at the end of the spec sheet */}
              {product.slug === "cm10m" && (
                <div className="pt-3 border-t border-black/8 text-center text-xs font-medium text-[#86868b]">
                  {t(
                    "Modelo CM-10M • Acero Calibre 14 • Despliegue ágil en sitio",
                    "Model CM-10M • 14-Gauge Steel • Rapid Jobsite Deployment"
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features and Finishes List */}
        <div className="bg-[#fbfbfd] border border-black/8 rounded-3xl p-8 sm:p-12 mb-20">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase font-bold tracking-widest text-capelton-green block mb-2">
              {t("Especificación Constructiva", "Constructive Specification")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f]">
              {t("Equipamiento e Ingeniería de Serie", "Standard Equipment & Engineering")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayFeatures.map((feat, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white border border-black/8 flex items-start gap-3 shadow-sm hover:border-capelton-green/30 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0 mt-0.5" />
                <span className="text-xs font-semibold text-[#434344] leading-relaxed">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {filteredRelated.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-[#1d1d1f]">
                {t("Otros Modelos en", "Other Models in")} {categoryName}
              </h3>
              <Link
                href="/#modelos"
                className="text-xs font-bold text-capelton-green hover:underline flex items-center gap-1"
              >
                <span>{t("Ver catálogo completo", "View complete catalog")}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
