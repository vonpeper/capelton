"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef, useId } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Layers,
  Check,
  Camera,
  ZoomIn,
  ZoomOut,
  Box,
  Compass,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toThumbUrl } from "@/lib/image-utils";

interface ProductGalleryProps {
  images: string[];
  realPhotos?: string[];
  modelCode: string;
  title: string;
  blueprintUrl?: string | null;
}

type GalleryItemType = "photo" | "interior" | "render" | "blueprint";

interface GalleryItem {
  url: string;
  thumbUrl: string;
  label: string;
  labelEn: string;
  type: GalleryItemType;
}

function classifyMedia(
  url: string,
  index: number,
  modelCode: string,
  fromRealList: boolean
): { label: string; labelEn: string; type: GalleryItemType } | null {
  const cleanUrl = url.split("?")[0].toLowerCase();
  const name = cleanUrl.split("/").pop() || "";
  const base = name.split(".")[0];

  // Filter out non-product icons, logos, or placeholder orbs
  if (
    base.match(/^\d+$/) ||
    name.includes("_blk") ||
    name.includes(".blk") ||
    name.includes("logo") ||
    name.includes("favicon") ||
    /\/interior_\d+\.png$/i.test(cleanUrl)
  ) {
    return null;
  }

  // Genuine field / studio real photographs
  if (cleanUrl.includes("/images/proyectos/aifa")) {
    return {
      label: "Fotografía real exterior en operación · SEMAR / AIFA",
      labelEn: "Real Field Photo · Deployed Unit (SEMAR / AIFA)",
      type: "photo",
    };
  }
  if (cleanUrl.includes("/images/proyectos/jurado")) {
    return {
      label: "Fotografía real interior · Mobiliario, climatización y acabados",
      labelEn: "Real Interior Field Photo · HVAC, Lighting & Furniture",
      type: "photo",
    };
  }
  if (cleanUrl.includes("/images/proyectos/michelin")) {
    return {
      label: "Fotografía real en sitio · Unidad comercial instalada",
      labelEn: "Real On-Site Photo · Commercial Installation",
      type: "photo",
    };
  }
  if (cleanUrl.includes("/images/proyectos/cfe")) {
    return {
      label: "Fotografía real en campo · Campamento modular en operación (CFE)",
      labelEn: "Real Field Photo · Modular Camp in Operation (CFE)",
      type: "photo",
    };
  }
  if (cleanUrl.includes("/images/proyectos/masto")) {
    return {
      label: "Fotografía real en traslado · Unidad médica remolcada CAPELTON",
      labelEn: "Real Field Photo · Mobile Medical Unit in Transit",
      type: "photo",
    };
  }
  if (cleanUrl.includes("/images/proyectos/liverpool")) {
    return {
      label: "Fotografía real en operación · Módulo comercial equipado",
      labelEn: "Real Field Photo · Commercial Module in Operation",
      type: "photo",
    };
  }
  if (cleanUrl.includes("/images/proyectos/oficinas-campo-real")) {
    return {
      label: "Fotografía real exterior · Caseta con clima y ventanería",
      labelEn: "Real Exterior Photo · Booth with Window & HVAC Mount",
      type: "photo",
    };
  }
  if (cleanUrl.includes("cfe-campamento-hd")) {
    return {
      label: "Fotografía real en campo · Campamento modular CAPELTON (CFE)",
      labelEn: "Real Field Photo · CAPELTON Modular Camp (CFE)",
      type: "photo",
    };
  }
  if (cleanUrl.includes("michelin-express-hd")) {
    return {
      label: "Fotografía real en operación · Módulo comercial Michelin Express",
      labelEn: "Real Commercial Photo · Michelin Express Installed Bay",
      type: "photo",
    };
  }
  if (cleanUrl.includes("modular-complejo")) {
    return {
      label: "Fotografía real en sitio · Complejo modular multi-módulo ensamblado",
      labelEn: "Real Site Photo · Assembled Multi-Module Complex",
      type: "photo",
    };
  }
  if (cleanUrl.includes("custom-interior-ejecutivo")) {
    return {
      label: "Fotografía real interior · Acabados ejecutivos, cocineta, TV y climatización",
      labelEn: "Real Executive Interior · Kitchenette, Meeting Area, TV & HVAC",
      type: "interior",
    };
  }
  if (cleanUrl.includes("caseta-exterior-planta")) {
    return {
      label: "Fotografía real exterior · Caseta fabricada en planta CAPELTON",
      labelEn: "Real Exterior Photo · Factory-Built CAPELTON Guard Booth",
      type: "photo",
    };
  }
  if (cleanUrl.includes("caseta-exterior-lateral")) {
    return {
      label: "Fotografía real lateral · Acabado exterior, ventanería y acometida eléctrica",
      labelEn: "Real Side View · Exterior Finish, Window & Electrical Inlet",
      type: "photo",
    };
  }
  if (cleanUrl.includes("caseta-condensadora-ac")) {
    return {
      label: "Fotografía real exterior · Condensadora de A/C instalada en caseta",
      labelEn: "Real Exterior Photo · Installed AC Condenser & Access Door",
      type: "photo",
    };
  }
  if (cleanUrl.includes("cocina-industrial-acero")) {
    return {
      label: "Fotografía real interior · Cocina industrial en acero inoxidable y extractor",
      labelEn: "Real Interior Photo · Stainless Steel Industrial Kitchen & Hood",
      type: "photo",
    };
  }
  if (cleanUrl.includes("comedor-cocineta-interior")) {
    return {
      label: "Fotografía real interior · Cocineta, gabinetes, tarja y aire acondicionado",
      labelEn: "Real Interior Photo · Cabinetry, Sink Kitchenette & HVAC",
      type: "photo",
    };
  }
  if (cleanUrl.includes("dormitorio-literas-clima")) {
    return {
      label: "Fotografía real interior · Dormitorio equipado con literas y climatización",
      labelEn: "Real Interior Photo · Equipped Bunk Beds & Climate Control",
      type: "photo",
    };
  }
  if (cleanUrl.includes("dormitorio-pasillo-campamento")) {
    return {
      label: "Fotografía real interior · Pasillo central de literas para campamento",
      labelEn: "Real Interior Photo · Central Camp Dormitory Bunks Corridor",
      type: "photo",
    };
  }
  if (cleanUrl.includes("sanitario-remolque-exterior")) {
    return {
      label: "Fotografía real en traslado · Unidad sanitaria móvil de doble puerta",
      labelEn: "Real Field Photo · Dual-Door Towable Portable Restroom Trailer",
      type: "photo",
    };
  }
  if (cleanUrl.includes("sanitario-interior-equipado")) {
    return {
      label: "Fotografía real interior · Lavamanos con mueble, WC y piso vinílico SPC",
      labelEn: "Real Interior Photo · Vanity Sink, Toilet & SPC Flooring",
      type: "photo",
    };
  }
  if (cleanUrl.includes("sanitario-patio-operacion")) {
    return {
      label: "Fotografía real exterior · Módulo sanitario móvil CAPELTON en patio",
      labelEn: "Real Exterior Photo · CAPELTON Mobile Restroom Unit in Yard",
      type: "photo",
    };
  }
  if (cleanUrl.includes("minibodega-interior-led")) {
    return {
      label: "Fotografía real interior · Muro metálico corrugado, iluminación LED y piso antiderrapante",
      labelEn: "Real Interior Photo · Corrugated Steel Walls, LED Strips & Diamond Floor",
      type: "photo",
    };
  }
  if (cleanUrl.includes("/videos/reel-2")) {
    return {
      label: "Fotografía real de chasis, neumático y condensadora Minisplit",
      labelEn: "Real Hardware Photo · Chassis, Wheel & Minisplit Condenser",
      type: "photo",
    };
  }

  // Detailed interior workspace & finishes views
  if (cleanUrl.includes("office-8x20-real")) {
    return {
      label: "Interior y equipamiento · Estaciones de trabajo, baño y Minisplit",
      labelEn: "Interior Finish View · Workstations, Half-Bath & HVAC",
      type: "interior",
    };
  }
  if (cleanUrl.includes("cm-6-bp-ret") || cleanUrl.includes("cm-6bp")) {
    return {
      label: "Interior de referencia · Piso SPC, panel blanco y aire acondicionado",
      labelEn: "Reference Interior · SPC Floor, Pintro Panels & HVAC",
      type: "interior",
    };
  }
  if (cleanUrl.includes("cm17bpp")) {
    return {
      label: "Interior ejecutivo · Privado, luminarias LED y área operativa",
      labelEn: "Executive Interior · Private Suite, LED Lighting & Workstations",
      type: "interior",
    };
  }
  if (cleanUrl.includes("cms10m-ret")) {
    return {
      label: "Interior sanitario · Mamparas, lavamanos e iluminación LED",
      labelEn: "Restroom Interior · Partitions, Dual Vanity & LED Lighting",
      type: "interior",
    };
  }
  if (cleanUrl.includes("tarja")) {
    return {
      label: "Detalle interior · Cocineta equipada con tarja y acabados",
      labelEn: "Interior Detail · Kitchenette with Sink & Cabinets",
      type: "interior",
    };
  }
  if (cleanUrl.includes("interior")) {
    return {
      label: "Referencia interior de línea · Acabados, ventana y clima",
      labelEn: "Line Reference Interior · Finishes, Window & Climate Control",
      type: "interior",
    };
  }

  // Architectural Layouts / Floor Plans (Complementary Technical Material)
  if (name.includes("doble_privado")) {
    return {
      label: "Plano / Distribución 3D: Doble Privado y Sanitario",
      labelEn: "3D Layout: Dual Private Suites & Restroom",
      type: "blueprint",
    };
  }
  if (name.includes("privado_bano")) {
    return {
      label: "Plano / Distribución 3D: Privado y Sanitario",
      labelEn: "3D Layout: Private Office & Restroom",
      type: "blueprint",
    };
  }
  if (name.includes("operativa_bano")) {
    return {
      label: "Plano / Distribución 3D: Área Operativa y Sanitario",
      labelEn: "3D Layout: Open Work Area & Restroom",
      type: "blueprint",
    };
  }
  if (name.includes("medio_bano")) {
    return {
      label: "Plano / Distribución 3D: Oficina con Medio Baño",
      labelEn: "3D Layout: Office with Private Restroom",
      type: "blueprint",
    };
  }
  if (name.includes("planta_3d_operativa")) {
    return {
      label: "Plano / Distribución 3D: Planta Operativa Abierta",
      labelEn: "3D Layout: Open Plan Workstations",
      type: "blueprint",
    };
  }
  if (name.includes("planta_3d_privado")) {
    return {
      label: "Plano / Distribución 3D: Despacho Privado y Operativo",
      labelEn: "3D Layout: Private Office & Work Area",
      type: "blueprint",
    };
  }
  if (
    name.includes("planta_3d_distribucion") ||
    name.includes("planta") ||
    name.includes("plano") ||
    name.includes("blueprint") ||
    name.includes("layout")
  ) {
    return {
      label: "Plano Arquitectónico / Distribución 3D",
      labelEn: "Architectural Layout / 3D Floor Plan",
      type: "blueprint",
    };
  }

  // Exterior 3D Renders (Complementary Technical Material)
  if (name.includes("elevacion_lateral")) {
    return {
      label: "Render 3D · Elevación Lateral",
      labelEn: "3D Render · Side Elevation",
      type: "render",
    };
  }
  if (name.includes("perspectiva_clima")) {
    return {
      label: "Render 3D · Perspectiva con Clima",
      labelEn: "3D Render · HVAC Perspective",
      type: "render",
    };
  }
  if (name.includes("perspectiva_posterior") || name.includes("posterior")) {
    return {
      label: "Render 3D · Perspectiva Posterior",
      labelEn: "3D Render · Rear Perspective",
      type: "render",
    };
  }
  if (name.includes("remolque")) {
    return {
      label: "Render 3D · Configuración Móvil con Remolque",
      labelEn: "3D Render · Towable Trailer Configuration",
      type: "render",
    };
  }
  if (name.includes("fija")) {
    return {
      label: "Render 3D · Configuración Fija en Sitio",
      labelEn: "3D Render · Stationary Configuration",
      type: "render",
    };
  }
  if (name.includes("persp")) {
    return {
      label: "Render 3D · Perspectiva Isométrica",
      labelEn: "3D Render · Isometric Perspective",
      type: "render",
    };
  }
  if (fromRealList) {
    return {
      label: `Fotografía real · ${modelCode}`,
      labelEn: `Real Photograph · ${modelCode}`,
      type: "photo",
    };
  }
  if (
    name.startsWith("cm") ||
    name.startsWith("minibodega") ||
    name.startsWith("hotel") ||
    name.startsWith("bodega") ||
    name.includes("render")
  ) {
    return {
      label: `Render 3D Exterior · ${modelCode}`,
      labelEn: `Exterior 3D Render · ${modelCode}`,
      type: "render",
    };
  }

  return {
    label: `Vista técnica #${index + 1}`,
    labelEn: `Technical View #${index + 1}`,
    type: "render",
  };
}

export default function ProductGallery({
  images,
  realPhotos = [],
  modelCode,
  title,
  blueprintUrl,
}: ProductGalleryProps) {
  const { t, language } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

  // Order media prioritizing verified real photography, keeping 3D renders and layouts clearly tagged
  const galleryItems = useMemo(() => {
    const rawItems: GalleryItem[] = [];
    const seenClean = new Set<string>();

    const addItem = (url: string, idx: number, fromRealList: boolean) => {
      if (!url) return;
      const cleanKey = url.split("?")[0];
      if (seenClean.has(cleanKey)) return;
      const info = classifyMedia(url, idx, modelCode, fromRealList);
      if (!info) return;
      seenClean.add(cleanKey);
      rawItems.push({
        url,
        thumbUrl: toThumbUrl(url),
        label: info.label,
        labelEn: info.labelEn,
        type: info.type,
      });
    };

    realPhotos.forEach((url, i) => addItem(url, i, true));
    images.forEach((url, i) => addItem(url, i, false));

    if (blueprintUrl) {
      addItem(blueprintUrl, images.length, false);
    }

    const photos = rawItems.filter((item) => item.type === "photo");
    const interiors = rawItems.filter((item) => item.type === "interior");
    const renders = rawItems.filter((item) => item.type === "render");
    const blueprints = rawItems.filter((item) => item.type === "blueprint");

    // When genuine field photographs exist, they lead slot #1; otherwise lead with primary exterior render + interior finishes immediately after
    if (photos.length > 0) {
      return [...photos, ...interiors, ...renders, ...blueprints];
    }
    const primaryExterior = renders.slice(0, 1);
    const remainingRenders = renders.slice(1);
    return [...primaryExterior, ...interiors, ...remainingRenders, ...blueprints];
  }, [images, realPhotos, modelCode, blueprintUrl]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState<"all" | "visual" | "technical">("all");
  const [isZoomed, setIsZoomed] = useState(false);

  const visibleItems = useMemo(() => {
    if (activeFilter === "visual") {
      const visual = galleryItems.filter((i) => i.type === "photo" || i.type === "interior");
      return visual.length > 0 ? visual : galleryItems;
    }
    if (activeFilter === "technical") {
      const tech = galleryItems.filter((i) => i.type === "render" || i.type === "blueprint");
      return tech.length > 0 ? tech : galleryItems;
    }
    return galleryItems;
  }, [galleryItems, activeFilter]);

  const currentItem = galleryItems[activeIndex] || galleryItems[0];

  const openLightbox = useCallback(() => {
    setIsZoomed(false);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeLightbox = useCallback(() => {
    setIsZoomed(false);
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  const handlePrev = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  }, [galleryItems.length]);

  const handleNext = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  }, [galleryItems.length]);

  // Safari fallback for <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pointerStartedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      pointerStartedOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (pointerStartedOutside && isOutside(e)) {
        dialog.close();
      }
      pointerStartedOutside = false;
    };

    const handleClose = () => setIsZoomed(false);

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    dialog.addEventListener("close", handleClose);

    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  // Keyboard arrow navigation when interacting with stage or dialog
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  const counts = useMemo(() => {
    const photoCount = galleryItems.filter((i) => i.type === "photo" || i.type === "interior").length;
    const technicalCount = galleryItems.filter((i) => i.type === "render" || i.type === "blueprint").length;
    return {
      all: galleryItems.length,
      visual: photoCount,
      technical: technicalCount,
    };
  }, [galleryItems]);

  if (galleryItems.length === 0) {
    return (
      <div className="relative bg-[#fbfbfd] rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center min-h-[380px] sm:min-h-[440px] border border-black/8 text-center shadow-xs overflow-hidden">
        <div className="relative z-10 flex flex-col items-center max-w-sm">
          <div className="w-16 h-16 rounded-2xl bg-white border border-black/8 shadow-sm flex items-center justify-center text-capelton-green mb-4">
            <Layers className="w-8 h-8" />
          </div>
          <span className="text-xl sm:text-2xl font-bold text-black tracking-tight mb-1">
            {modelCode}
          </span>
          <p className="text-xs text-[#6e6e73] mb-4">{title}</p>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-capelton-green/10 text-capelton-green border border-capelton-green/20">
            <Check className="w-3 h-3" />
            {t("Ficha Técnica y Planos Ejecutivos Disponibles", "Spec Sheet & Blueprints Available")}
          </span>
        </div>
      </div>
    );
  }

  const currentLabel = language === "en" ? currentItem.labelEn : currentItem.label;

  const badgeMeta: Record<
    GalleryItemType,
    { labelEs: string; labelEn: string; classes: string; icon: React.ReactNode }
  > = {
    photo: {
      labelEs: "Fotografía real",
      labelEn: "Real photo",
      classes: "bg-capelton-green text-white border-capelton-green",
      icon: <Camera className="w-3 h-3" />,
    },
    interior: {
      labelEs: "Acabado / Interior",
      labelEn: "Interior finish",
      classes: "bg-[#111827] text-white border-[#111827]",
      icon: <Layers className="w-3 h-3" />,
    },
    render: {
      labelEs: "Material técnico · Render 3D",
      labelEn: "Technical · 3D Render",
      classes: "bg-white/95 text-[#374151] border-black/15",
      icon: <Box className="w-3 h-3 text-capelton-green" />,
    },
    blueprint: {
      labelEs: "Material técnico · Plano / Distribución",
      labelEn: "Technical · Floor Plan",
      classes: "bg-white/95 text-[#374151] border-black/15",
      icon: <Compass className="w-3 h-3 text-capelton-green" />,
    },
  };

  const activeBadge = badgeMeta[currentItem.type];
  const isFullFramePhoto = currentItem.type === "photo" || currentItem.type === "interior";

  return (
    <div className="space-y-3.5 select-none">
      {/* Filter Pills: Real & Interior vs Complementary 3D Renders & Floor Plans */}
      {counts.visual > 0 && counts.technical > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setActiveFilter("all");
              setActiveIndex(0);
            }}
            className={`px-3.5 py-1.5 rounded-full transition-colors duration-200 shrink-0 cursor-pointer ${
              activeFilter === "all"
                ? "bg-[#111827] text-white shadow-xs"
                : "bg-black/[0.04] text-[#515154] hover:text-black hover:bg-black/[0.08]"
            }`}
          >
            {t("Todas las vistas", "All Views")} ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveFilter("visual");
              const firstVisualIdx = galleryItems.findIndex(
                (item) => item.type === "photo" || item.type === "interior"
              );
              if (firstVisualIdx >= 0) setActiveIndex(firstVisualIdx);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-colors duration-200 shrink-0 cursor-pointer ${
              activeFilter === "visual"
                ? "bg-capelton-green text-white shadow-xs"
                : "bg-capelton-green/10 text-capelton-darkgreen hover:bg-capelton-green/20 border border-capelton-green/25"
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{t("Fotos y acabados", "Photos & Interiors")} ({counts.visual})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveFilter("technical");
              const firstTechIdx = galleryItems.findIndex(
                (item) => item.type === "render" || item.type === "blueprint"
              );
              if (firstTechIdx >= 0) setActiveIndex(firstTechIdx);
            }}
            className={`px-3.5 py-1.5 rounded-full transition-colors duration-200 shrink-0 cursor-pointer ${
              activeFilter === "technical"
                ? "bg-[#111827] text-white shadow-xs"
                : "bg-black/[0.04] text-[#515154] hover:text-black hover:bg-black/[0.08]"
            }`}
          >
            {t("Renders 3D y planos", "3D Renders & Plans")} ({counts.technical})
          </button>
        </div>
      )}

      {/* Main High-Resolution Visual Stage */}
      <div className="relative bg-[#fbfbfd] rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[340px] sm:min-h-[450px] border border-black/8 shadow-sm overflow-hidden group">
        {/* Top Metadata & Zoom Trigger */}
        <div className="w-full flex items-center justify-between gap-2 mb-3 z-20">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border shadow-2xs shrink-0 ${activeBadge.classes}`}
            >
              {activeBadge.icon}
              <span>{language === "en" ? activeBadge.labelEn : activeBadge.labelEs}</span>
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/[0.05] text-[#515154] shrink-0">
              {activeIndex + 1} / {galleryItems.length}
            </span>
          </div>

          <button
            type="button"
            onClick={openLightbox}
            aria-label={t("Ampliar imagen y revisar acabados", "Enlarge image to inspect finishes")}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-neutral-100 border border-black/12 text-[11px] font-semibold text-[#1d1d1f] shadow-2xs transition-colors shrink-0 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-capelton-green" />
            <span className="hidden sm:inline">{t("Ampliar", "Zoom")}</span>
          </button>
        </div>

        {/* Interactive Stage Image Container */}
        <div
          onClick={openLightbox}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openLightbox();
            }
          }}
          aria-label={`${modelCode} - ${currentLabel}. ${t("Haz clic para ampliar", "Click to enlarge")}`}
          className="relative w-full h-64 sm:h-[360px] rounded-xl sm:rounded-2xl overflow-hidden cursor-zoom-in flex items-center justify-center bg-white/80 border border-black/5"
        >
          <Image
            key={currentItem.url}
            src={currentItem.url}
            alt={`${modelCode} - ${currentLabel}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1024px) 100vw, 720px"
            className={`transition-transform duration-300 ${
              isFullFramePhoto
                ? "object-cover"
                : currentItem.type === "blueprint"
                ? "object-contain p-3 sm:p-5 bg-white"
                : "object-contain p-2 sm:p-4 drop-shadow-[0_14px_26px_rgba(0,0,0,0.08)]"
            }`}
          />

          {/* Prev / Next Navigation Buttons */}
          {galleryItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label={t("Imagen anterior", "Previous image")}
                className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 border border-black/12 text-[#111827] shadow-md flex items-center justify-center hover:bg-white active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label={t("Siguiente imagen", "Next image")}
                className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 border border-black/12 text-[#111827] shadow-md flex items-center justify-center hover:bg-white active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption Bar */}
        <p className="w-full text-xs text-[#4b5563] mt-3 font-medium text-center sm:text-left px-1">
          {currentLabel}
        </p>
      </div>

      {/* Responsive Lightweight Thumbnail Carousel Strip */}
      {visibleItems.length > 1 && (
        <div className="pt-0.5">
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 px-0.5 snap-x snap-mandatory no-scrollbar">
            {galleryItems.map((item, idx) => {
              const isFilteredOut =
                (activeFilter === "visual" && item.type !== "photo" && item.type !== "interior") ||
                (activeFilter === "technical" && item.type !== "render" && item.type !== "blueprint");
              if (isFilteredOut) return null;

              const isActive = activeIndex === idx;
              const itemLabel = language === "en" ? item.labelEn : item.label;
              const isRealThumb = item.type === "photo" || item.type === "interior";

              return (
                <button
                  key={item.url}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-[68px] h-[68px] sm:w-20 sm:h-20 rounded-xl shrink-0 snap-start overflow-hidden transition-all duration-200 cursor-pointer bg-white outline-none focus-visible:ring-2 focus-visible:ring-capelton-green ${
                    isActive
                      ? "border-2 border-capelton-green shadow-[0_4px_14px_rgba(0,177,64,0.2)] opacity-100"
                      : "border border-neutral-200 hover:border-neutral-400 opacity-75 hover:opacity-100"
                  }`}
                  aria-label={`${t("Ver", "View")} ${itemLabel}`}
                  aria-pressed={isActive}
                >
                  <Image
                    src={item.thumbUrl}
                    alt={itemLabel}
                    fill
                    loading="lazy"
                    sizes="80px"
                    className={isRealThumb ? "object-cover" : "object-contain p-1.5"}
                  />
                  {item.type === "photo" && (
                    <span className="absolute bottom-1 left-1 px-1 py-0.5 rounded bg-capelton-green text-white text-[8px] font-bold uppercase leading-none">
                      {t("Real", "Real")}
                    </span>
                  )}
                  {item.type === "blueprint" && (
                    <span className="absolute bottom-1 left-1 px-1 py-0.5 rounded bg-[#111827]/85 text-white text-[8px] font-bold uppercase leading-none">
                      {t("Plano", "Plan")}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Native Accessible Lightbox Modal (<dialog closedby="any">) */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby={dialogTitleId}
        className="m-auto w-[96vw] max-w-6xl max-h-[94dvh] rounded-2xl sm:rounded-3xl bg-[#0b1016] text-white p-0 border border-white/15 shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-md open:flex open:flex-col"
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/10 shrink-0">
          <div className="min-w-0">
            <span className="text-[11px] uppercase font-bold text-capelton-green tracking-wider block">
              {modelCode} · {activeIndex + 1} / {galleryItems.length}
            </span>
            <h2 id={dialogTitleId} className="text-sm sm:text-base font-bold text-white truncate">
              {currentLabel}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              aria-pressed={isZoomed}
              aria-label={isZoomed ? t("Reducir zoom", "Zoom out") : t("Ampliar acabados", "Inspect details")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              <span className="hidden sm:inline">{isZoomed ? "1x" : t("Acercar", "Zoom in")}</span>
            </button>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label={t("Cerrar visor de imagen", "Close image viewer")}
                onClick={closeLightbox}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* High-Res Stage Viewport */}
        <div className="relative flex-1 min-h-[52vh] sm:min-h-[65vh] overflow-auto flex items-center justify-center p-3 sm:p-6 bg-[#070a0f]">
          <div
            onClick={() => setIsZoomed((z) => !z)}
            className={`relative transition-transform duration-300 cursor-zoom-in ${
              isZoomed ? "w-[160%] h-[90vh] sm:w-[150%]" : "w-full h-[54vh] sm:h-[66vh]"
            }`}
          >
            <Image
              src={currentItem.url}
              alt={`${modelCode} - ${currentLabel}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {galleryItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 transition-colors cursor-pointer z-10"
                aria-label={t("Anterior", "Previous")}
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 transition-colors cursor-pointer z-10"
                aria-label={t("Siguiente", "Next")}
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </>
          )}
        </div>

        {/* Lightweight Thumbnail Strip in Modal */}
        {galleryItems.length > 1 && (
          <div className="px-4 py-3 border-t border-white/10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar shrink-0 bg-[#0b1016]">
            {galleryItems.map((item, idx) => {
              const itemLabel = language === "en" ? item.labelEn : item.label;
              return (
                <button
                  key={item.url}
                  type="button"
                  onClick={() => {
                    setIsZoomed(false);
                    setActiveIndex(idx);
                  }}
                  aria-label={`${t("Ver", "View")} ${itemLabel}`}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden shrink-0 transition-all bg-white/10 border-2 cursor-pointer ${
                    activeIndex === idx
                      ? "border-capelton-green opacity-100 scale-105"
                      : "border-white/20 opacity-50 hover:opacity-90"
                  }`}
                >
                  <Image
                    src={item.thumbUrl}
                    alt={itemLabel}
                    fill
                    loading="lazy"
                    sizes="56px"
                    className={item.type === "photo" || item.type === "interior" ? "object-cover" : "object-contain p-1"}
                  />
                </button>
              );
            })}
          </div>
        )}
      </dialog>
    </div>
  );
}
