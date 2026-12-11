"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  FileText,
  Eye,
  ArrowUpRight,
  Users,
  Scale,
  Box,
  Building2,
  Shield,
  Bed,
  Bath,
  Utensils,
  HeartPulse,
  Boxes,
  AlertTriangle,
} from "lucide-react";
import { ProductModel } from "@/lib/types";
import { getTechnicalSheetDetails, COMMERCIAL_WHATSAPP_NUMBER } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { usePdfViewer } from "@/context/PdfViewerContext";
import { trackWhatsAppClick } from "@/lib/analytics";
import { toThumbUrl } from "@/lib/image-utils";

interface ProductCardProps {
  product: ProductModel;
  forcedLang?: "es" | "en";
}

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  oficinas: Building2,
  casetas: Shield,
  dormitorios: Bed,
  sanitarios: Bath,
  comedores: Utensils,
  consultorios: HeartPulse,
  contenedores: Boxes,
  almacenes: Boxes,
};

function formatPeopleCapacity(capacity: string, lang: string): string {
  if (!capacity) return "";
  if (lang !== "en") return capacity;
  return capacity
    .replace(/personas/gi, "people")
    .replace(/persona/gi, "person")
    .replace(/\ba\b/gi, "to")
    .replace(/\bA\b/g, "to");
}

export default function ProductCard({ product, forcedLang }: ProductCardProps) {
  const { t, language } = useLanguage();
  const activeLang = forcedLang || language;
  const { getModelMedia } = useCMSContent();
  const { openPdfViewer } = usePdfViewer();
  const media = getModelMedia(product.slug);
  const images = media?.images && media.images.length > 0 ? media.images : product.images;
  const mainImageRaw = images && images.length > 0 ? images[0] : null;
  const mainImage = mainImageRaw ? toThumbUrl(mainImageRaw) : null;
  const blueprintImage = media?.blueprintUrl !== undefined ? (media.blueprintUrl || null) : (product.blueprintUrl || null);
  const CatIcon = CATEGORY_ICONS[product.category] || Box;

  return (
    <div className="group bg-white rounded-3xl p-6 flex flex-col justify-between border border-black/8 hover:border-capelton-green/40 transition-all duration-500 shadow-sm hover:shadow-[0_15px_35px_rgba(0,0,0,0.06)]">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-capelton-green px-2.5 py-1 rounded-full bg-capelton-green/10 border border-capelton-green/20">
            {activeLang === "en" ? (product.category === "oficinas" ? "Mobile Offices" : product.categoryName) : t(product.categoryName)}
          </span>
          {product.isFlagship && (
            <span className="text-[10px] font-semibold text-[#515154] px-2 py-0.5 rounded-full bg-black/[0.04] border border-black/8">
              {activeLang === "en" ? "Flagship" : t("Insignia", "Flagship")}
            </span>
          )}
        </div>

        {/* Product Image / Blueprint / Technical Spec Card */}
        <Link
          href={`/modelos/${product.slug}`}
          className="block relative w-full h-48 sm:h-56 mb-6 overflow-hidden rounded-2xl bg-[#fbfbfd] border border-black/[0.03]"
        >
          {mainImage ? (
            <Image
              src={mainImage}
              alt={product.title}
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 200px"
              className="object-contain p-2 transform group-hover:scale-105 transition-transform duration-500 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.06)]"
            />
          ) : blueprintImage ? (
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              <Image
                src={toThumbUrl(blueprintImage)}
                alt={`Plano ${product.title}`}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 200px"
                className="object-contain p-3 filter contrast-125 group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2 right-2 text-[9px] font-semibold text-[#515154] bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-black/8 shadow-2xs">
                {t("Plano Oficial", "CAD Blueprint")}
              </span>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center rounded-xl bg-gradient-to-b from-[#f8f8fa] to-[#f0f0f4] border border-black/5 p-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-xs border border-black/8 mb-2.5 text-capelton-green group-hover:scale-110 transition-transform duration-300">
                <CatIcon className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-[#1d1d1f] tracking-tight mb-0.5">{product.modelCode}</span>
              <span className="text-[11px] font-medium text-[#6e6e73] mb-2">{product.dimensions}</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 border border-capelton-green/20 px-2.5 py-0.5 rounded-full">
                {t("Ficha Técnica Disponible", "Spec Sheet Available")}
              </span>
            </div>
          )}
        </Link>

        {/* Title and Tagline */}
        <div className="mb-4">
          <Link href={`/modelos/${product.slug}`} className="transition-colors group-hover:text-capelton-green">
            <h3 className="text-base sm:text-lg font-bold text-[#1d1d1f] group-hover:text-capelton-green transition-colors leading-snug line-clamp-2">
              {activeLang === "en" ? (product.titleEn || product.title) : product.title}
            </h3>
          </Link>
          <p className="text-xs text-[#6e6e73] line-clamp-2 mt-1.5">
            {activeLang === "en" ? (product.taglineEn || product.tagline) : product.tagline}
          </p>
        </div>

        {/* Key Specs Pills */}
        <div className="grid grid-cols-2 gap-2 py-3 border-y border-black/8 mb-4 text-[11px]">
          <div className="flex items-center gap-1.5 text-[#515154]">
            <Box className="w-3.5 h-3.5 text-capelton-green shrink-0" />
            <span className="truncate">
              {activeLang === "en" && product.slug === "cm6m"
                ? "20×8×11'-1\" ft (6.10×2.44m)"
                : activeLang === "en" && product.slug === "cm8m"
                ? "28×8×11'-2\" ft (8.00×2.50m)"
                : activeLang === "en" && product.slug === "cmv6m2"
                ? "8×8×8'-2\" ft (2.44×2.44m)"
                : product.dimensions}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[#515154]">
            <Scale className="w-3.5 h-3.5 text-capelton-green shrink-0" />
            <span className="truncate">
              {product.weight === "N/A"
                ? (activeLang === "en" ? "Per spec" : "Según config.")
                : product.weight}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[#515154] col-span-2">
            <Users className="w-3.5 h-3.5 text-capelton-green shrink-0" />
            <span className="truncate font-medium">
              {activeLang === "en" ? "Capacity" : t("Capacidad", "Capacity")}:{" "}
              {activeLang === "en" && product.slug === "cm6m"
                ? "4 Workstations (Open) · 2 (Private)"
                : activeLang === "en" && product.slug === "cm8m"
                ? "1 to 7 People (Executive)"
                : activeLang === "en" && product.slug === "cmv6m2"
                ? "1 to 2 People (Security)"
                : formatPeopleCapacity(product.peopleCapacity, activeLang)}
            </span>
          </div>
        </div>
      </div>

      {/* Card Actions */}
      {(() => {
        const sheet = getTechnicalSheetDetails(product.slug, activeLang);
        return (
          <div className="flex items-center gap-2 pt-2">
            {sheet.url ? (
              <button
                type="button"
                onClick={() =>
                  openPdfViewer(
                    sheet.url!,
                    `Ficha Técnica Oficial • ${product.modelCode}`,
                    product.modelCode
                  )
                }
                className="flex-1 py-2.5 px-3 rounded-full text-xs font-semibold text-center text-black bg-black/[0.04] hover:bg-black/[0.08] transition-all flex items-center justify-center gap-1.5 border border-black/8 cursor-pointer"
                title={activeLang === "en" ? sheet.buttonTextEn : sheet.buttonTextEs}
              >
                <Eye className="w-3.5 h-3.5 text-capelton-green" />
                <span>{activeLang === "en" ? "Consult Spec Sheet" : "Consultar Ficha"}</span>
              </button>
            ) : sheet.status === "pending_review" ? (
              <a
                href={
                  activeLang === "en"
                    ? `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hello, I would like to request certified engineering specs for model ${product.modelCode}`
                      )}`
                    : `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hola, deseo solicitar la ficha técnica validada con Ingeniería para el modelo ${product.modelCode}`
                      )}`
                }
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("ventas", `product_card_pending_${product.modelCode}`)}
                className="flex-1 py-2.5 px-3 rounded-full text-[11px] font-semibold text-center text-amber-800 bg-amber-50 hover:bg-amber-100 transition-all flex items-center justify-center gap-1.5 border border-amber-200"
                title={activeLang === "en" ? (sheet.discrepancyNoteEn || "Contact engineering for validated specs") : "Solicitar ficha validada con Ingeniería"}
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">{activeLang === "en" ? "Specs in Review" : "Especificaciones en revisión"}</span>
              </a>
            ) : (
              <Link
                href={`/modelos/${product.slug}`}
                className="flex-1 py-2.5 px-3 rounded-full text-xs font-semibold text-center text-black bg-black/[0.04] hover:bg-black/[0.08] transition-all flex items-center justify-center gap-1 border border-black/8"
              >
                <span>{activeLang === "en" ? "View Model" : t("Ver modelo", "View Model")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
            <a
              href={`https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                activeLang === "en"
                  ? `Hello, I would like to request a quote for model ${product.titleEn || product.title} (Purchase / Rental options).`
                  : `Hola, solicito cotización del modelo ${product.title} (Opciones de Compra / Renta).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("ventas", `product_card_${product.modelCode}`)}
              className="py-2.5 px-3 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all flex items-center justify-center gap-1 shadow-[0_2px_10px_rgba(0,177,64,0.25)]"
              title={activeLang === "en" ? "Quote This Model" : t("Cotizar este modelo", "Quote This Model")}
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span className="hidden sm:inline">{activeLang === "en" ? "Quote Model" : t("Cotizar este modelo", "Quote This Model")}</span>
            </a>
          </div>
        );
      })()}
    </div>
  );
}
