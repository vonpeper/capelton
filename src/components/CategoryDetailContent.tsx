"use client";

import React, { useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ChevronRight, MessageCircle, Sparkles } from "lucide-react";
import { Category, ProductModel } from "@/lib/types";
import ProductCard from "@/components/ProductCard";
import SciFiHeading from "@/components/SciFiHeading";
import { useLanguage, Language } from "@/context/LanguageContext";
import { trackWhatsAppClick } from "@/lib/analytics";
import { CONTACT_INFO } from "@/lib/data";
import { toThumbUrl } from "@/lib/image-utils";

interface CategoryDetailContentProps {
  category: Category;
  categoryProducts: ProductModel[];
}

export default function CategoryDetailContent({
  category,
  categoryProducts,
}: CategoryDetailContentProps) {
  const { t, language, setLanguage } = useLanguage();
  const searchParams = useSearchParams();
  const urlLang = searchParams?.get("lang") as Language | null;
  const activeLang: Language = (urlLang === "en" || urlLang === "es") ? urlLang : language;

  // Sincronizar hacia el contexto si la URL especifica un idioma distinto
  useEffect(() => {
    if (urlLang === "en" || urlLang === "es") {
      if (language !== urlLang) {
        setLanguage(urlLang);
      }
    }
  }, [urlLang, language, setLanguage]);

  const categoryName = (activeLang === "en" && category.nameEn) ? category.nameEn : t(category.name);

  const displayedProducts = categoryProducts;

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#6e6e73] mb-8">
          <Link href={activeLang === "en" ? "/?lang=en" : "/"} className="hover:text-black transition-colors">
            {activeLang === "en" ? "Home" : "Inicio"}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={activeLang === "en" ? "/?lang=en#categorias" : "/#categorias"} className="hover:text-black transition-colors">
            {activeLang === "en" ? "Categories" : "Categorías"}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-black font-semibold">{categoryName}</span>
        </nav>

        {/* Category Header with Authentic Render */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-16 pb-12 border-b border-black/8">
          <div className="max-w-2xl">
            <SciFiHeading
              text={categoryName}
              className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-black tracking-tight mb-4 leading-[1.02]"
              align="left"
              showLaser={true}
              showHudTag={true}
              hudTag={activeLang === "en" ? `MODULAR SYSTEM // CAT-${category.id.toUpperCase()}` : `SISTEMA MODULAR // CAT-${category.id.toUpperCase()}`}
            />
            <p className="text-base sm:text-lg text-[#6e6e73] leading-relaxed">
              {(activeLang === "en" && category.taglineEn) ? category.taglineEn : category.tagline}{" "}
              {activeLang === "en"
                ? `We offer ${categoryProducts.length} field-proven engineering configurations available for deployment or custom build.`
                : `Contamos con ${categoryProducts.length} configuraciones de ingeniería probada en campo para tu proyecto.`}
            </p>
          </div>
          {(category.image || category.corteImage) && (
            <div className="relative w-full lg:w-96 h-48 sm:h-64 lg:h-72 shrink-0 flex items-center justify-center">
              <Image
                src={toThumbUrl(category.image || category.corteImage || "")}
                alt={categoryName}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 450px, 300px"
                className="object-contain filter drop-shadow-[0_16px_28px_rgba(0,0,0,0.08)]"
              />
            </div>
          )}
        </div>

        {/* Products Grid */}
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} forcedLang={activeLang} />
            ))}

          </div>
        ) : (
          /* Custom Engineering Fallback for categories with no pre-configured models */
          <div className="bg-[#fbfbfd] border border-black/8 p-8 sm:p-14 text-center rounded-3xl max-w-3xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-widest text-capelton-green block mb-2">
              {activeLang === "en" ? "Bespoke Engineering" : "Ingeniería Especializada"}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-black mb-3">
              {activeLang === "en" ? `Custom Modular Units: ${categoryName}` : `Módulos a la Medida: ${categoryName}`}
            </h3>
            <p className="text-[#6e6e73] text-sm leading-relaxed max-w-xl mx-auto mb-8">
              {activeLang === "en"
                ? "We are adding new standard models in this category. We develop any modular solution engineered to your site specifications."
                : "Estamos integrando nuevos modelos estándar en esta categoría. Desarrollamos cualquier solución modular bajo diseño y especificación técnica requerida."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`${CONTACT_INFO.ventas.waLink}?text=${encodeURIComponent(
                  activeLang === "en"
                    ? `Hello, I am interested in quoting custom modules for ${categoryName}.`
                    : `Hola, me interesa cotizar módulos a la medida para ${categoryName}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("ventas", `category_bespoke_${category.id}`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white text-xs font-bold transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{activeLang === "en" ? "Request Custom Engineering Quote" : "Cotizar Proyecto a la Medida"}</span>
              </a>
              <Link
                href={activeLang === "en" ? "/?lang=en#modelos" : "/#modelos"}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full bg-white hover:bg-black hover:text-white text-black text-xs font-semibold transition-all border border-black/10"
              >
                <span>{activeLang === "en" ? "View Models Catalog" : t("Ver modelos principales", "View Models Catalog")}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
