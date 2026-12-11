"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Check,
  Building2,
  Shield,
  BedDouble,
  Bath,
  UtensilsCrossed,
  Boxes,
  HeartPulse,
  Sparkles,
  Maximize2,
  ArrowRight,
  ArrowLeftRight,
  X,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { products, categories, getTechnicalSheetDetails, COMMERCIAL_WHATSAPP_NUMBER } from "@/lib/data";
import { getModelModality } from "@/lib/modality";
import { ProductModel } from "@/lib/types";
import FadeIn from "@/components/FadeIn";
import SciFiHeading from "@/components/SciFiHeading";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { toThumbUrl } from "@/lib/image-utils";
import { trackWhatsAppClick } from "@/lib/analytics";

const DUO_FEATURE_MAP: Record<string, string> = {
  "sistema de aire acondicionado": "Air conditioning system",
  "aire acondicionado": "Air conditioning system",
  "luminarias led": "LED lighting fixtures",
  "lámparas led": "Energy-efficient LED lighting",
  "lámparas led y contactos 127v": "LED lighting & 127V outlets",
  "muros de lámina pintro": "Pre-painted steel sheet walls",
  "muros de lámina pintro de 3\"": "3\" Insulated pintro steel panels",
  "muros de lámina pintro de 3”": "3\" Insulated pintro steel panels",
  "muros de lámina de acero troquelada": "Stamped steel corrugated sheet walls",
  "muros termoacústicos pintro blanco brillante de 3\"": "3\" High-gloss white pintro insulated panels",
  "ventanas de aluminio": "Anodized aluminum windows",
  "ventanas de aluminio corredizas": "Sliding aluminum windows",
  "ventanas de aluminio abatibles": "Awning aluminum windows",
  "ventana de aluminio abatible": "Awning aluminum window",
  "4 ventanas de aluminio abatibles": "4 Aluminum awning windows",
  "6 ventanas de aluminio abatibles": "6 Aluminum awning windows",
  "sanitario completo": "Full private restroom",
  "sanitario con regadera premium y lavabo": "Restroom with shower & sink",
  "1/2 baño privado": "Private 1/2 bath",
  "1/2 baño privado con inodoro ecológico y lavabo": "Private 1/2 bath with eco toilet and sink",
  "medio baño": "Private 1/2 bath",
  "medio baño e internado": "Private 1/2 bath & observation quarters",
  "área de consultorio privado": "Private clinical consultation area",
  "2 sanitarios": "2 Restroom stalls",
  "2 lavabos": "2 Sinks",
  "2 extractores de aire": "2 Air exhaust fans",
  "extractor de aire": "Air exhaust fan",
  "calentador de agua": "Water heater",
  "calentador eléctrico": "Electric water heater",
  "presurizador": "Water pressure booster system",
  "lavamanos y regadera": "Sink and shower module",
  "mesa y bancas integradas": "Integrated dining table and benches",
  "cocina con tarja": "Kitchenette with sink",
  "cocineta con tarja": "Kitchenette with sink",
  "literas para 4 personas": "Bunk beds for 4 people",
  "piso de spc": "High-durability SPC flooring",
  "piso laminado de spc": "High-durability SPC rigid-core flooring",
  "piso de madera osb": "OSB structural wood subfloor",
  "piso laminado de spc y sistema de aire acondicionado": "SPC laminate flooring and air conditioning system",
  "piso laminado de spc y preparación para minisplit": "SPC laminate flooring and minisplit prep",
  "mesas de trabajo": "Integrated workstations",
  "4 mesas de trabajo": "4 Built-in workstations",
  "4 mesas de trabajo en melamina negra (mdf 15 mm)": "4 Black melamine workstations (15mm MDF)",
  "escritorio de melamina negra (mdf 15 mm) con repisa": "15mm Black melamine desk with utility shelf",
  "ventana corrediza de servicio de aluminio": "Aluminum sliding service window",
  "aislamiento termoacústico": "Thermoacoustic insulation",
  "instalación eléctrica nom": "NOM-certified electrical system",
  "contactos 127v": "127V standard electrical outlets",
  "contactos 127v e iluminación led": "127V electrical outlets and LED lighting",
  "puerta de aluminio": "Heavy-duty exterior aluminum door",
  "2 puertas de aluminio": "2 Exterior aluminum doors",
  "puerta con chapa": "Exterior door with deadbolt lock",
  "estructura de acero": "Reinforced structural steel frame",
  "chasis de acero": "Heavy-duty steel chassis",
  "chasis de acero con 4 torres de nivelación y escalera antiderrapante": "Steel chassis with 4 leveling jacks and non-slip stairs",
  "chasis de acero doble eje, 4 torres de nivelación y 6 ventanas": "Dual-axle steel chassis, 4 leveling jacks, and 6 awning windows",
  "escalera de acero antiderrapante": "Non-slip structural steel stairs",
  "2 escaleras de acero antiderrapante": "2 Non-slip structural steel stairs",
  "escalera de ascenso": "Non-slip steel access stairs",
  "gato mecánico": "Mechanical leveling jack",
  "gato mecánico nivelador": "Mechanical leveling jack",
  "4 gatos de nivelación": "4 Leveling jacks",
  "torres de nivelación": "Leveling jacks",
  "4 torres de nivelación": "4 Heavy-duty leveling jacks",
  "2 ejes": "Dual heavy-duty axles",
  "eje doble": "Dual heavy-duty axles",
  "eje sencillo": "Single heavy-duty axle",
  "eje sencillo desmontable": "Removable single axle",
  "tirón desmontable": "Removable trailer hitch",
  "cortina metálica enrollable": "Roll-up steel security door",
  "cortina metálica": "Roll-up steel security door",
  "luces de navegación": "Highway clearance navigation lights",
};

const DEFAULT_DUO_SPECS_ES = [
  "Chasis estructural monolítico reforzado",
  "Aislamiento termoacústico continuo",
  "Instalación eléctrica bajo norma NOM",
];

const DEFAULT_DUO_SPECS_EN = [
  "Reinforced monolithic structural chassis",
  "Continuous thermoacoustic insulation",
  "NOM-certified electrical installation",
];

const CATEGORY_MODEL_ORDER: Record<string, string[]> = {
  oficinas: ["cm3m", "cm4m", "cm6m", "cm8m", "cm10m", "cm12m", "cm14m", "cm17m"],
  dormitorios: ["cmd4ib", "cmdbc6m", "cmd10br", "cmdc10m", "cmd12m", "cmd12x60", "hotel12x60"],
  comedores: ["cmk6m", "cmk8m", "cmm12co"],
  sanitarios: ["cml6x16", "cms10m", "cmb10m"],
  casetas: ["cmvc3m2", "cmv6m2"],
  contenedores: ["minibodega-casa-seca", "minibodega-contenedor", "bodega8x32"],
  consultorios: ["cm4-mm", "cm6-mm", "cm8-mm", "cm10-mm"],
};

const DEFAULT_CATEGORY_PAIRS: Record<string, [string, string]> = {
  oficinas: ["cm6m", "cm8m"],
  dormitorios: ["cmd4ib", "cmdbc6m"],
  comedores: ["cmk6m", "cmk8m"],
  sanitarios: ["cml6x16", "cms10m"],
  casetas: ["cmvc3m2", "cmv6m2"],
  contenedores: ["minibodega-casa-seca", "bodega8x32"],
  consultorios: ["cm4-mm", "cm6-mm"],
};

const MODEL_LABELS: Record<string, string> = {
  // Oficinas Móviles
  cm3m: "CM-3M",
  cm4m: "CM-4M",
  cm6m: "CM-6M",
  cm8m: "CM-8M",
  cm10m: "CM-10M",
  cm12m: "CM-12M",
  cm14m: "CM-14M",
  cm17m: "CM-17M",

  // Casetas
  cmvc3m2: "CMVC-3M2",
  cmv6m2: "CMCV-6M2",

  // Dormitorios Móviles
  cmd4ib: "CMD-4IB",
  cmdbc6m: "CMDBC-6M",
  cmd10br: "CMD-10BR",
  cmdc10m: "CMDC-10M",
  cmd12m: "CMD-12M",
  cmd12x60: "CMD-12X60",
  hotel12x60: "HOTEL 12X60",

  // Sanitarios Móviles
  cml6x16: "CML-6X16",
  cms10m: "CMS-10M",
  cmb10m: "CMB-10M",

  // Comedores Móviles
  cmk6m: "CMK-6M",
  cmk8m: "CMK-8M",
  cmm12co: "CMM-12CO",

  // Minibodegas
  bodega8x32: "MINIBODEGA 8X32",
  "minibodega-casa-seca": "MB-CS4Y6",
  "minibodega-contenedor": "MB-CON4Y6",

  // Consultorios Médicos
  "cm4-mm": "CM-4MM",
  "cm6-mm": "CM-6MM",
  "cm8-mm": "CM-8MM",
  "cm10-mm": "CM-10MM",
};

const CATEGORY_META: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    code: string;
    labelEs: string;
    labelEn: string;
    specs: { es: string; en: string };
  }
> = {
  oficinas: {
    icon: Building2,
    code: "SEC-01",
    labelEs: "Oficinas Móviles",
    labelEn: "Mobile Offices",
    specs: { es: "8 Modelos · Oficinas Ejecutivas y Mando", en: "8 Models · Executive & Command Offices" },
  },
  casetas: {
    icon: Shield,
    code: "SEC-02",
    labelEs: "Casetas",
    labelEn: "Security Booths",
    specs: { es: "2 Modelos · Control Perimetral 360°", en: "2 Models · 360° Perimeter Control" },
  },
  dormitorios: {
    icon: BedDouble,
    code: "SEC-03",
    labelEs: "Dormitorios Móviles",
    labelEn: "Crew Quarters",
    specs: { es: "7 Modelos · Campamentos de Obra", en: "7 Models · Field Work Camps" },
  },
  sanitarios: {
    icon: Bath,
    code: "SEC-04",
    labelEs: "Sanitarios Móviles",
    labelEn: "Restroom Units",
    specs: { es: "3 Modelos · Módulos y Regaderas", en: "3 Models · Restrooms & Showers" },
  },
  comedores: {
    icon: UtensilsCrossed,
    code: "SEC-05",
    labelEs: "Comedores Móviles",
    labelEn: "Dining Units",
    specs: { es: "3 Modelos · Cocina & Comedor Masivo", en: "3 Models · Kitchen & Dining" },
  },
  contenedores: {
    icon: Boxes,
    code: "SEC-06",
    labelEs: "Minibodegas",
    labelEn: "Storage Units",
    specs: { es: "3 Modelos · Bodegas y Resguardo", en: "3 Models · Storage & Shelters" },
  },
  consultorios: {
    icon: HeartPulse,
    code: "SEC-07",
    labelEs: "Consultorios Móviles",
    labelEn: "Mobile Medical Units",
    specs: { es: "4 Modelos · Clínicas Médicas NOM", en: "4 Models · Mobile Medical NOM" },
  },
};

function cleanDuoFeatures(features: string[], language: string): string[] {
  const filtered = (features || []).filter((f) => {
    const lower = f.toLowerCase().trim();
    return (
      !lower.includes("_blk") &&
      !lower.includes(".blk") &&
      !lower.includes("vista") &&
      !lower.includes("ficha") &&
      !lower.includes("mini bodega") &&
      !lower.includes("minibodega") &&
      !lower.includes("pintura automotriz") &&
      !lower.includes("pintura al horno") &&
      !lower.includes("lámina pintro") &&
      !lower.includes("chasis electrogalvanizado") &&
      !lower.includes("estructura de acero de alta resistencia") &&
      f.trim().length > 3
    );
  });
  if (filtered.length > 0) {
    return filtered.map((f) => {
      if (language === "en") {
        return DUO_FEATURE_MAP[f.toLowerCase().trim()] || f;
      }
      return f;
    });
  }
  return language === "en" ? DEFAULT_DUO_SPECS_EN : DEFAULT_DUO_SPECS_ES;
}

function getModelPlantaImage(model: ProductModel): string | null {
  const images = model.images || [];

  // Prioridad 1: Plano operativo / básico abierto (Open / Sin divisiones)
  const openPlanta = images.find((img) => {
    const l = img.toLowerCase();
    return (
      (l.includes("planta") || l.includes("layout")) &&
      (l.includes("operativa") || l.includes("abierta") || l.includes("open") || l.includes("distribucion")) &&
      !l.includes("privado") &&
      !l.includes("bano")
    );
  });
  if (openPlanta) {
    return `${openPlanta.split("?")[0]}?v=2027`;
  }

  // Prioridad 2: Cualquier planta que NO incluya privado ni baño
  const basicPlanta = images.find((img) => {
    const l = img.toLowerCase();
    return (
      (l.includes("planta") || l.includes("layout")) &&
      !l.includes("privado") &&
      !l.includes("bano")
    );
  });
  if (basicPlanta) {
    return `${basicPlanta.split("?")[0]}?v=2027`;
  }

  // Prioridad 3: blueprintUrl del modelo
  let url: string | null = model.blueprintUrl || null;
  if (!url) {
    const planta = images.find(
      (img) => img.toLowerCase().includes("planta") || img.includes("blueprints") || img.includes("layout")
    );
    if (planta) url = planta;
  }
  if (!url) return null;
  const base = url.split("?")[0];
  return `${base}?v=2027`;
}

function formatPeopleCapacity(capacity: string, lang: string): string {
  if (!capacity) return "";
  if (lang !== "en") return capacity;
  return capacity
    .replace(/personas/gi, "people")
    .replace(/persona/gi, "person")
    .replace(/\ba\b/gi, "to")
    .replace(/\bA\b/g, "to");
}

function formatWeight(weight?: string, language: string = "es"): string {
  if (!weight || weight === "N/A" || weight === "Por confirmar") {
    return language === "en" ? "Not specified" : "No especificado";
  }
  return weight;
}

function formatLoadCapacity(capacity?: string, language: string = "es"): string {
  if (!capacity || capacity === "N/A" || capacity === "Por confirmar" || capacity === "SUSPENSIÓN") {
    return language === "en" ? "Not specified" : "No especificada";
  }
  return capacity;
}

function getModelOptionLabel(model: ProductModel, _language?: string): string {
  return MODEL_LABELS[model.slug] || model.modelCode || model.title;
}

export default function DuoSwitcher() {
  const { t, language } = useLanguage();
  const [activeCategoryId, setActiveCategoryId] = useState<string>("oficinas");
  const [modelAId, setModelAId] = useState<string>("cm6m");
  const [modelBId, setModelBId] = useState<string>("cm8m");

  const effectiveCategoryId = useMemo(() => {
    if (!categories.some((c) => c.id === activeCategoryId)) {
      return "oficinas";
    }
    return activeCategoryId;
  }, [activeCategoryId]);

  const selectableModels = useMemo(() => {
    let list = products.filter((p) => p.category === effectiveCategoryId);
    const order = CATEGORY_MODEL_ORDER[effectiveCategoryId];
    if (order) {
      return [...list].sort((a, b) => {
        const indexA = order.indexOf(a.slug);
        const indexB = order.indexOf(b.slug);
        return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
      });
    }
    return [...list].sort((a, b) => {
      const numA = parseInt(a.modelCode.replace(/\D+/g, "") || "999", 10);
      const numB = parseInt(b.modelCode.replace(/\D+/g, "") || "999", 10);
      return numA - numB;
    });
  }, [effectiveCategoryId]);

  // Filter only categories that have available models
  const availableCategories = useMemo(() => {
    return categories.filter((c) => products.some((p) => p.category === c.id));
  }, []);

  const modelA = useMemo(() => {
    const found = selectableModels.find((p) => p.slug === modelAId);
    if (found) return found;
    return selectableModels[0] || products[0];
  }, [selectableModels, modelAId]);

  const modelB = useMemo(() => {
    const found = selectableModels.find((p) => p.slug === modelBId);
    if (found) return found;
    if (selectableModels.length > 1) {
      return selectableModels[1];
    }
    return selectableModels[0] || products[1];
  }, [selectableModels, modelBId]);

  const { getModelMedia } = useCMSContent();
  const mediaA = getModelMedia(modelA.slug);
  const imagesA = mediaA?.images && mediaA.images.length > 0 ? mediaA.images : modelA.images;

  const mediaB = getModelMedia(modelB.slug);
  const imagesB = mediaB?.images && mediaB.images.length > 0 ? mediaB.images : modelB.images;

  const sheetA = getTechnicalSheetDetails(modelA.slug, language, mediaA?.technicalSheetUrl, mediaA?.technicalSheetUrlEn);
  const sheetB = getTechnicalSheetDetails(modelB.slug, language, mediaB?.technicalSheetUrl, mediaB?.technicalSheetUrlEn);
  const isModelAReview = sheetA.status === "pending_review";
  const isModelBReview = sheetB.status === "pending_review";

  const handleCategoryChange = (newCatId: string) => {
    setActiveCategoryId(newCatId);
    const defaultPair = DEFAULT_CATEGORY_PAIRS[newCatId];
    if (defaultPair) {
      setModelAId(defaultPair[0]);
      setModelBId(defaultPair[1]);
    } else {
      const prods = products.filter((p) => p.category === newCatId);
      if (prods.length >= 2) {
        setModelAId(prods[0].slug);
        setModelBId(prods[1].slug);
      } else if (prods.length === 1) {
        setModelAId(prods[0].slug);
        setModelBId(prods[0].slug);
      }
    }
  };

  const plantaA = getModelPlantaImage(modelA);
  const plantaB = getModelPlantaImage(modelB);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; subtitle?: string } | null>(null);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const currentCategory = useMemo(() => {
    return availableCategories.find((c) => c.id === effectiveCategoryId) || availableCategories[0];
  }, [availableCategories, effectiveCategoryId]);

  const currentMeta = CATEGORY_META[effectiveCategoryId] || CATEGORY_META["oficinas"];

  return (
    <section id="comparador" className="py-20 sm:py-28 bg-white text-[#1d1d1f] relative overflow-hidden border-t border-black/5 scroll-mt-20">
      <span id="duo-comparator" className="sr-only" />
      {/* Ambient Breathing Radial Pulse in Capelton Green */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-capelton-green/10 via-capelton-green/3 to-transparent rounded-full blur-[150px] pointer-events-none animate-pulse duration-[6000ms]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-capelton-green block mb-2">
              {t("Comparador Técnico de Modelos", "Technical Model Comparator")}
            </span>
            <SciFiHeading
              text={t(
                "Encuentra la unidad adecuada para tu proyecto.",
                "Find the Right Unit for Your Project."
              )}
              as="h2"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.12] mb-3"
              showLaser={false}
              showHudTag={false}
              duration={700}
            />
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed max-w-2xl mx-auto">
              {t(
                "Compara dimensiones, peso, aforo, planos de distribución y equipamiento respaldados por las fichas técnicas oficiales.",
                "Compare dimensions, weight, capacity, floor plans, and equipment backed by official technical spec sheets."
              )}
            </p>
          </div>
        </FadeIn>

        {/* Dynamic Heavy-Duty Industrial Lock / Vault Dropdown Category Selector */}
        <FadeIn direction="up" delay={80}>
          <div ref={dropdownRef} className="relative max-w-xl mx-auto mb-10 z-40">
            {/* Main Mechanical Lock Trigger Button */}
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-expanded={isDropdownOpen}
              aria-haspopup="listbox"
              className="w-full relative group rounded-2xl bg-gradient-to-b from-[#252529] via-[#1a1a1d] to-[#121214] p-3 sm:p-3.5 border-2 border-neutral-700/80 hover:border-capelton-green/70 shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-all duration-300 text-left flex items-center justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-capelton-green/50"
            >
              {/* 4 Corner Industrial Mechanical Rivets */}
              <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-neutral-600 border border-neutral-900 pointer-events-none" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-neutral-600 border border-neutral-900 pointer-events-none" />
              <span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-neutral-600 border border-neutral-900 pointer-events-none" />
              <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-neutral-600 border border-neutral-900 pointer-events-none" />

              {/* Left: Comparator Icon */}
              <div className="flex items-center gap-3.5 sm:gap-4 pl-1">
                <div
                  className={`relative w-12 h-12 rounded-xl bg-gradient-to-br from-neutral-700 via-neutral-900 to-black border-2 transition-all duration-300 flex items-center justify-center shadow-inner shrink-0 ${
                    isDropdownOpen
                      ? "border-capelton-green shadow-[0_0_15px_rgba(0,177,64,0.4)]"
                      : "border-neutral-600 group-hover:border-neutral-500"
                  }`}
                >
                  {/* Dial notch marks */}
                  <span className="absolute top-1 w-1.5 h-0.5 bg-neutral-400 rounded-full" />
                  <span className="absolute bottom-1 w-1.5 h-0.5 bg-neutral-400 rounded-full" />
                  <span className="absolute left-1 w-0.5 h-1.5 bg-neutral-400 rounded-full" />
                  <span className="absolute right-1 w-0.5 h-1.5 bg-neutral-400 rounded-full" />

                  {/* Comparator Icon */}
                  <ArrowLeftRight
                    className={`w-5 h-5 text-capelton-green transition-transform duration-300 ${
                      isDropdownOpen ? "scale-110" : "group-hover:scale-110"
                    }`}
                  />

                  {/* Status Diode LED */}
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-capelton-green opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-capelton-green border border-black shadow-[0_0_8px_#00b140]" />
                  </span>
                </div>

                {/* Center: Comparator Details */}
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[9px] font-mono tracking-[0.22em] text-[#a1a1aa] uppercase font-semibold">
                      {t("COMPARADOR", "COMPARATOR")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {language === "en" ? (currentMeta?.labelEn || currentCategory?.name) : (currentCategory?.name || currentMeta?.labelEs)}
                    </h3>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-white/10 text-neutral-300 border border-white/10">
                      {currentCategory?.modelsCount || 9} {language === "en" ? "MODELS" : "MODELOS"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Rotary Mechanical Latch Toggle */}
              <div className="pr-1.5 flex items-center shrink-0">
                <div
                  className={`w-9 h-9 rounded-xl bg-black/60 border flex items-center justify-center transition-all duration-300 shadow-sm ${
                    isDropdownOpen
                      ? "border-capelton-green text-capelton-green bg-capelton-green/10"
                      : "border-neutral-700 text-neutral-400 group-hover:text-white group-hover:border-neutral-500"
                  }`}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>
            </button>

            {/* Heavy-Duty Industrial Vault Selection Panel (Dropdown Popover) */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  style={{ backgroundColor: "#141416" }}
                  className="absolute top-full mt-2.5 left-0 right-0 border-2 border-neutral-700 rounded-2xl shadow-[0_30px_70px_rgba(0,0,0,0.7)] p-3 z-50 overflow-hidden ring-1 ring-white/10"
                >
                  {/* Header bar of the panel */}
                  <div className="flex items-center justify-between px-3 py-2.5 mb-2 rounded-xl bg-black/60 border border-neutral-800 text-[11px] font-mono text-neutral-300 uppercase tracking-wider">
                    <span className="flex items-center gap-2 font-bold text-white">
                      <span className="w-2 h-2 rounded-full bg-capelton-green shadow-[0_0_8px_#00b140]" />
                      {t("LÍNEAS MODULARES EN OBRA", "ACTIVE ON-SITE MODULAR LINES")}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-capelton-green font-bold border border-neutral-700 text-[10px]">
                      {availableCategories.length} {t("LÍNEAS", "CATEGORIES")}
                    </span>
                  </div>

                  {/* Category Options List */}
                  <div className="flex flex-col gap-1.5 max-h-[390px] overflow-y-auto pr-1">
                    {availableCategories.map((cat) => {
                      const isActive = effectiveCategoryId === cat.id;
                      const meta = CATEGORY_META[cat.id];
                      const IconComp = meta?.icon || Building2;
                      const catName = language === "en" ? (meta?.labelEn || cat.name) : (cat.name || meta?.labelEs);
                      const catSpecs = meta ? (language === "en" ? meta.specs.en : meta.specs.es) : "";

                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            handleCategoryChange(cat.id);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-200 cursor-pointer border group ${
                            isActive
                              ? "bg-[#002a10] border-2 border-capelton-green text-white shadow-[0_0_20px_rgba(0,177,64,0.18)]"
                              : "bg-[#1c1c20] hover:bg-[#26262c] border border-neutral-800 hover:border-neutral-600 text-white"
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors shrink-0 ${
                                isActive
                                  ? "bg-capelton-green text-black border-capelton-green shadow-[0_0_12px_rgba(0,177,64,0.5)] font-bold"
                                  : "bg-black/70 text-neutral-300 border-neutral-700 group-hover:text-capelton-green group-hover:border-capelton-green/60"
                              }`}
                            >
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <span className={`text-sm sm:text-base font-bold transition-colors truncate block ${
                                isActive ? "text-white font-extrabold" : "text-white group-hover:text-capelton-green"
                              }`}>
                                {catName}
                              </span>
                              <span className={`text-xs block mt-0.5 leading-snug truncate ${
                                isActive ? "text-emerald-100 font-medium" : "text-neutral-300 group-hover:text-neutral-100"
                              }`}>
                                {catSpecs || ("tagline" in cat ? (cat as any).tagline : "")}
                              </span>
                            </div>
                          </div>

                          {/* Active Indicator */}
                          <div className="flex items-center gap-2.5 pl-3 shrink-0">
                            <span
                              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                                isActive
                                  ? "bg-capelton-green text-black border-capelton-green shadow-xs"
                                  : "bg-black/50 text-neutral-300 border-neutral-700"
                              }`}
                            >
                              {cat.modelsCount} mod
                            </span>
                            {isActive ? (
                              <Check className="w-4 h-4 text-capelton-green stroke-[2.5]" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border-2 border-neutral-600 group-hover:border-capelton-green transition-colors" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </FadeIn>

        {/* Side-by-Side Model Comparison Matrix */}
        <FadeIn direction="up" delay={140}>
          <div
            role="region"
            aria-label={t("Comparativa técnica lado a lado de modelos", "Side-by-side technical model comparison")}
            className="bg-[#fafafc] border border-black/8 rounded-[28px] sm:rounded-[40px] p-3.5 sm:p-8 lg:p-10 max-w-5xl mx-auto shadow-sm"
          >
            {/* Top Products Comparison Row */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-8 pb-6 sm:pb-8 border-b border-black/8">
              {/* Model A Card */}
              <div className="flex flex-col items-center text-center min-w-0">
                <div className="mb-3 sm:mb-4 w-full max-w-xs">
                  <label
                    htmlFor="comparator-select-a"
                    className="text-[10px] uppercase font-bold tracking-wider text-[#6e6e73] block mb-1.5"
                  >
                    {t("Modelo A", "Model A")}
                  </label>
                  <select
                    id="comparator-select-a"
                    value={modelA.slug}
                    onChange={(e) => setModelAId(e.target.value)}
                    className="w-full min-h-[42px] bg-white border border-black/15 rounded-full px-2.5 sm:px-4 py-2 text-[11px] sm:text-sm font-semibold text-black focus:outline-none focus:border-capelton-green transition-all shadow-2xs cursor-pointer truncate"
                  >
                    {selectableModels.map((m) => (
                      <option key={m.slug} value={m.slug} className="text-black">
                        {getModelOptionLabel(m, language)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-2">
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      getModelModality(modelA) === "venta_y_renta"
                        ? "bg-capelton-green/12 text-[#007a2c] border-capelton-green/35"
                        : "bg-[#111827] text-white border-[#111827]"
                    }`}
                  >
                    {getModelModality(modelA) === "venta_y_renta"
                      ? t("Venta y Renta", "Sale & Rental")
                      : t("Solo Venta", "Sale Only")}
                  </span>
                </div>

                <div className="relative w-full h-36 sm:h-60 lg:h-68 mb-3 flex items-center justify-center">
                  {imagesA && imagesA[0] ? (
                    <Image
                      src={toThumbUrl(imagesA[0])}
                      alt={modelA.title}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 320px, 340px"
                      className="object-contain filter drop-shadow-[0_10px_16px_rgba(0,0,0,0.06)]"
                    />
                  ) : (
                    <div className="w-full h-full max-w-[260px] rounded-2xl bg-black/[0.03] border border-black/8 flex flex-col items-center justify-center p-2.5 text-center">
                      <span className="text-xs sm:text-sm font-bold text-black">{modelA.modelCode}</span>
                      <span className="text-[10px] sm:text-[11px] text-[#6e6e73] mt-0.5">{modelA.dimensions}</span>
                      <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full mt-2 text-capelton-green bg-capelton-green/10 border border-capelton-green/20">
                        {t("Ficha Técnica Oficial", "Official Spec Sheet")}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="text-sm sm:text-xl font-bold tracking-tight text-black mb-3 leading-snug min-h-[2.6rem] flex items-center justify-center">
                  {language === "en" ? (modelA.titleEn || modelA.title || modelA.modelCode) : (modelA.title || modelA.modelCode)}
                </h3>

                <div className="w-full max-w-xs mt-auto flex flex-col gap-2">
                  <a
                    href={`https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      language === "en"
                        ? `Hello, I would like to quote ${modelA.titleEn || modelA.title || modelA.modelCode} (${modelA.modelCode}) from the CAPELTON comparator.`
                        : `Hola, me interesa cotizar la ${modelA.title || modelA.modelCode} (${modelA.modelCode}) que revisé en el comparador de CAPELTON.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-department="ventas"
                    data-tracking-context={`duo_quote_${modelA.slug}`}
                    onClick={() => trackWhatsAppClick("ventas", `duo_quote_${modelA.slug}`)}
                    className="w-full py-2.5 px-2.5 sm:px-4 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white font-bold text-[11px] sm:text-sm text-center leading-tight transition-all shadow-2xs hover:shadow flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                    <span>{t("Cotizar este modelo", "Quote this model")}</span>
                  </a>
                  <Link
                    href={`/modelos/${modelA.slug}`}
                    className="w-full py-2 px-2.5 sm:px-4 rounded-full bg-white hover:bg-black hover:text-white border border-black/15 text-black font-semibold text-[11px] sm:text-sm text-center transition-all shadow-2xs flex items-center justify-center gap-1 group/btn"
                  >
                    <span>{t("Ver detalles", "View details")}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 transition-all" />
                  </Link>
                </div>
              </div>

              {/* Model B Card */}
              <div className="flex flex-col items-center text-center min-w-0">
                <div className="mb-3 sm:mb-4 w-full max-w-xs">
                  <label
                    htmlFor="comparator-select-b"
                    className="text-[10px] uppercase font-bold tracking-wider text-[#6e6e73] block mb-1.5"
                  >
                    {t("Modelo B", "Model B")}
                  </label>
                  <select
                    id="comparator-select-b"
                    value={modelB.slug}
                    onChange={(e) => setModelBId(e.target.value)}
                    className="w-full min-h-[42px] bg-white border border-black/15 rounded-full px-2.5 sm:px-4 py-2 text-[11px] sm:text-sm font-semibold text-black focus:outline-none focus:border-capelton-green transition-all shadow-2xs cursor-pointer truncate"
                  >
                    {selectableModels.map((m) => (
                      <option key={m.slug} value={m.slug} className="text-black">
                        {getModelOptionLabel(m, language)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-2">
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      getModelModality(modelB) === "venta_y_renta"
                        ? "bg-capelton-green/12 text-[#007a2c] border-capelton-green/35"
                        : "bg-[#111827] text-white border-[#111827]"
                    }`}
                  >
                    {getModelModality(modelB) === "venta_y_renta"
                      ? t("Venta y Renta", "Sale & Rental")
                      : t("Solo Venta", "Sale Only")}
                  </span>
                </div>

                <div className="relative w-full h-36 sm:h-60 lg:h-68 mb-3 flex items-center justify-center">
                  {imagesB && imagesB[0] ? (
                    <Image
                      src={toThumbUrl(imagesB[0])}
                      alt={modelB.title}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 320px, 340px"
                      className="object-contain filter drop-shadow-[0_10px_16px_rgba(0,0,0,0.06)]"
                    />
                  ) : (
                    <div className="w-full h-full max-w-[260px] rounded-2xl bg-black/[0.03] border border-black/8 flex flex-col items-center justify-center p-2.5 text-center">
                      <span className="text-xs sm:text-sm font-bold text-black">{modelB.modelCode}</span>
                      <span className="text-[10px] sm:text-[11px] text-[#6e6e73] mt-0.5">{modelB.dimensions}</span>
                      <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full mt-2 text-capelton-green bg-capelton-green/10 border border-capelton-green/20">
                        {t("Ficha Técnica Oficial", "Official Spec Sheet")}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="text-sm sm:text-xl font-bold tracking-tight text-black mb-3 leading-snug min-h-[2.6rem] flex items-center justify-center">
                  {language === "en" ? (modelB.titleEn || modelB.title || modelB.modelCode) : (modelB.title || modelB.modelCode)}
                </h3>

                <div className="w-full max-w-xs mt-auto flex flex-col gap-2">
                  <a
                    href={`https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      language === "en"
                        ? `Hello, I would like to quote ${modelB.titleEn || modelB.title || modelB.modelCode} (${modelB.modelCode}) from the CAPELTON comparator.`
                        : `Hola, me interesa cotizar la ${modelB.title || modelB.modelCode} (${modelB.modelCode}) que revisé en el comparador de CAPELTON.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-department="ventas"
                    data-tracking-context={`duo_quote_${modelB.slug}`}
                    onClick={() => trackWhatsAppClick("ventas", `duo_quote_${modelB.slug}`)}
                    className="w-full py-2.5 px-2.5 sm:px-4 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white font-bold text-[11px] sm:text-sm text-center leading-tight transition-all shadow-2xs hover:shadow flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                    <span>{t("Cotizar este modelo", "Quote this model")}</span>
                  </a>
                  <Link
                    href={`/modelos/${modelB.slug}`}
                    className="w-full py-2 px-2.5 sm:px-4 rounded-full bg-white hover:bg-black hover:text-white border border-black/15 text-black font-semibold text-[11px] sm:text-sm text-center transition-all shadow-2xs flex items-center justify-center gap-1 group/btn"
                  >
                    <span>{t("Ver detalles", "View details")}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 transition-all" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Comparison Matrix: Independent Weight and Capacity Rows */}
            <div className="mt-6 bg-white rounded-2xl sm:rounded-3xl border border-black/8 overflow-hidden shadow-xs divide-y divide-black/5 text-xs sm:text-sm">
              {/* Fila 1: Dimensiones generales */}
              <div className="py-3.5 px-4 sm:px-6">
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-[#86868b] block text-center mb-1">
                  {t("Dimensiones Generales (Largo × Ancho × Alto)", "General Dimensions (Length × Width × Height)")}
                </span>
                <div className="grid grid-cols-2 gap-4 sm:gap-8 text-center">
                  <span className="text-sm sm:text-base font-bold text-black">
                    {isModelAReview ? t("En revisión técnica", "Specs in review") : modelA.dimensions}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-black">
                    {isModelBReview ? t("En revisión técnica", "Specs in review") : modelB.dimensions}
                  </span>
                </div>
              </div>

              {/* Fila 2: Capacidad de personal (Aforo) */}
              <div className="py-3.5 px-4 sm:px-6 bg-[#fbfbfd]">
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-[#86868b] block text-center mb-1">
                  {t("Capacidad de personal (Aforo)", "Personnel Capacity (Occupancy)")}
                </span>
                <div className="grid grid-cols-2 gap-4 sm:gap-8 text-center">
                  <span className="text-sm sm:text-base font-bold text-capelton-green">
                    {isModelAReview ? t("Por confirmar", "Pending") : formatPeopleCapacity(modelA.peopleCapacity, language)}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-capelton-green">
                    {isModelBReview ? t("Por confirmar", "Pending") : formatPeopleCapacity(modelB.peopleCapacity, language)}
                  </span>
                </div>
              </div>

              {/* Fila 3: Peso del remolque (Tara) - Fila Independiente */}
              <div className="py-3.5 px-4 sm:px-6">
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-[#86868b] block text-center mb-1">
                  {t("Peso del remolque (Tara)", "Trailer Tare Weight")}
                </span>
                <div className="grid grid-cols-2 gap-4 sm:gap-8 text-center">
                  <span className="text-sm sm:text-base font-bold text-black">
                    {isModelAReview ? t("En revisión técnica", "Specs in review") : formatWeight(modelA.weight, language)}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-black">
                    {isModelBReview ? t("En revisión técnica", "Specs in review") : formatWeight(modelB.weight, language)}
                  </span>
                </div>
              </div>

              {/* Fila 4: Capacidad de carga máxima - Fila Independiente */}
              <div className="py-3.5 px-4 sm:px-6 bg-[#fbfbfd]">
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-[#86868b] block text-center mb-1">
                  {t("Capacidad de carga máxima", "Maximum Load Capacity")}
                </span>
                <div className="grid grid-cols-2 gap-4 sm:gap-8 text-center">
                  <span className="text-sm sm:text-base font-bold text-black">
                    {isModelAReview ? t("En revisión técnica", "Specs in review") : formatLoadCapacity(modelA.loadCapacity, language)}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-black">
                    {isModelBReview ? t("En revisión técnica", "Specs in review") : formatLoadCapacity(modelB.loadCapacity, language)}
                  </span>
                </div>
              </div>

              {/* Fila 5: Plano de Distribución Interior (Planta) */}
              <div className="py-5 px-2.5 sm:px-6">
                <div className="text-center mb-3">
                  <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-[#86868b] block">
                    {t("Plano de Distribución Interior (Planta Arquitectónica)", "Interior Architectural Floor Plan")}
                  </span>
                  <span className="text-[10px] text-[#6e6e73]">
                    {t("Distribución oficial a escala para revisión de ingeniería y espacio en sitio", "Official scaled layout for site layout and engineering review")}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-8 items-stretch">
                  {/* Planta Model A */}
                  <div
                    onClick={() => {
                      if (plantaA && !isModelAReview) {
                        setLightboxImage({
                          src: plantaA,
                          title: `${t("Plano Arquitectónico", "Floor Plan")} · ${modelA.modelCode}`,
                          subtitle: `${modelA.dimensions} · ${t("Distribución de planta oficial a escala", "Official scaled floor distribution")}`,
                        });
                      }
                    }}
                    className={`relative w-full min-h-[200px] sm:min-h-[320px] lg:min-h-[380px] bg-white rounded-2xl p-2.5 sm:p-5 flex flex-col items-center justify-between border border-black/10 shadow-2xs group/plan ${
                      plantaA && !isModelAReview ? "cursor-pointer hover:border-capelton-green/50 hover:shadow-md transition-all" : ""
                    }`}
                  >
                    {plantaA && !isModelAReview && (
                      <div className="absolute top-3 right-3 opacity-0 group-hover/plan:opacity-100 transition-opacity bg-black/80 text-white px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1.5 shadow-md z-10 pointer-events-none">
                        <Maximize2 className="w-3 h-3 text-capelton-green" />
                        <span>{t("Ampliar", "Expand")}</span>
                      </div>
                    )}
                    {isModelAReview ? (
                      <div className="text-center p-4 my-auto">
                        <FileText className="w-8 h-8 text-amber-600 mx-auto mb-2 opacity-80" />
                        <span className="text-xs font-semibold text-black block mb-1">
                          {t("Plano en proceso de validación", "Floor plan in review")}
                        </span>
                        <span className="text-[10px] text-[#86868b] block max-w-[200px] mx-auto">
                          {t("Distribución y cotas en revisión por ingeniería", "Layout under technical review")}
                        </span>
                      </div>
                    ) : plantaA ? (
                      <div className="relative w-full h-36 sm:h-72 lg:h-84 flex items-center justify-center my-auto px-1 sm:px-2">
                        <Image
                          src={plantaA}
                          alt={`Plano ${modelA.modelCode}`}
                          fill
                          loading="lazy"
                          decoding="async"
                          sizes="(max-width: 1024px) 50vw, 450px"
                          className="object-contain filter contrast-110 drop-shadow-xs group-hover/plan:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="text-center p-4 my-auto">
                        <FileText className="w-8 h-8 text-capelton-green mx-auto mb-2 opacity-80" />
                        <span className="text-xs font-semibold text-black block mb-1">
                          {t("Plano detallado en ficha técnica", "Detailed plan in spec sheet")}
                        </span>
                        <span className="text-[10px] text-[#86868b] block max-w-[200px] mx-auto">
                          {t("Consulta la distribución arquitectónica oficial en la ficha del modelo", "See official architectural layout in model page")}
                        </span>
                      </div>
                    )}
                    <div className="mt-2 pt-2 border-t border-black/5 w-full flex items-center justify-between text-[11px] text-[#86868b]">
                      <span className="font-mono text-[10px] uppercase font-semibold text-black">{modelA.modelCode}</span>
                      <span className={`text-[10px] font-semibold ${isModelAReview ? "text-amber-700" : "text-capelton-green"}`}>
                        {isModelAReview ? t("En revisión", "In review") : t("Planta confirmada", "Confirmed layout")}
                      </span>
                    </div>
                  </div>

                  {/* Planta Model B */}
                  <div
                    onClick={() => {
                      if (plantaB && !isModelBReview) {
                        setLightboxImage({
                          src: plantaB,
                          title: `${t("Plano Arquitectónico", "Floor Plan")} · ${modelB.modelCode}`,
                          subtitle: `${modelB.dimensions} · ${t("Distribución de planta oficial a escala", "Official scaled floor distribution")}`,
                        });
                      }
                    }}
                    className={`relative w-full min-h-[200px] sm:min-h-[320px] lg:min-h-[380px] bg-white rounded-2xl p-2.5 sm:p-5 flex flex-col items-center justify-between border border-black/10 shadow-2xs group/plan ${
                      plantaB && !isModelBReview ? "cursor-pointer hover:border-capelton-green/50 hover:shadow-md transition-all" : ""
                    }`}
                  >
                    {plantaB && !isModelBReview && (
                      <div className="absolute top-3 right-3 opacity-0 group-hover/plan:opacity-100 transition-opacity bg-black/80 text-white px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1.5 shadow-md z-10 pointer-events-none">
                        <Maximize2 className="w-3 h-3 text-capelton-green" />
                        <span>{t("Ampliar", "Expand")}</span>
                      </div>
                    )}
                    {isModelBReview ? (
                      <div className="text-center p-4 my-auto">
                        <FileText className="w-8 h-8 text-amber-600 mx-auto mb-2 opacity-80" />
                        <span className="text-xs font-semibold text-black block mb-1">
                          {t("Plano en proceso de validación", "Floor plan in review")}
                        </span>
                        <span className="text-[10px] text-[#86868b] block max-w-[200px] mx-auto">
                          {t("Distribución y cotas en revisión por ingeniería", "Layout under technical review")}
                        </span>
                      </div>
                    ) : plantaB ? (
                      <div className="relative w-full h-36 sm:h-72 lg:h-84 flex items-center justify-center my-auto px-1 sm:px-2">
                        <Image
                          src={plantaB}
                          alt={`Plano ${modelB.modelCode}`}
                          fill
                          loading="lazy"
                          decoding="async"
                          sizes="(max-width: 1024px) 50vw, 450px"
                          className="object-contain filter contrast-110 drop-shadow-xs group-hover/plan:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="text-center p-4 my-auto">
                        <FileText className="w-8 h-8 text-capelton-green mx-auto mb-2 opacity-80" />
                        <span className="text-xs font-semibold text-black block mb-1">
                          {t("Plano detallado en ficha técnica", "Detailed plan in spec sheet")}
                        </span>
                        <span className="text-[10px] text-[#86868b] block max-w-[200px] mx-auto">
                          {t("Consulta la distribución arquitectónica oficial en la ficha del modelo", "See official architectural layout in model page")}
                        </span>
                      </div>
                    )}
                    <div className="mt-2 pt-2 border-t border-black/5 w-full flex items-center justify-between text-[11px] text-[#86868b]">
                      <span className="font-mono text-[10px] uppercase font-semibold text-black">{modelB.modelCode}</span>
                      <span className={`text-[10px] font-semibold ${isModelBReview ? "text-amber-700" : "text-capelton-green"}`}>
                        {isModelBReview ? t("En revisión", "In review") : t("Planta confirmada", "Confirmed layout")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fila 6: Equipamiento base de serie */}
              <div className="py-5 px-3 sm:px-6 bg-[#fbfbfd]">
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-[#86868b] block text-center mb-3">
                  {t("Equipamiento base de serie", "Standard Equipment")}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
                  <div className="rounded-xl bg-white p-3.5 sm:p-4 border border-black/6">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-capelton-green block mb-2 sm:hidden">
                      {modelA.modelCode}
                    </span>
                    <ul className="space-y-2 text-left">
                      {cleanDuoFeatures(modelA.features, language).map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#333336]">
                          <Check className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                          <span className="leading-snug">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-white p-3.5 sm:p-4 border border-black/6">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-capelton-green block mb-2 sm:hidden">
                      {modelB.modelCode}
                    </span>
                    <ul className="space-y-2 text-left">
                      {cleanDuoFeatures(modelB.features, language).map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#333336]">
                          <Check className="w-3.5 h-3.5 text-capelton-green shrink-0 mt-0.5" />
                          <span className="leading-snug">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Architectural layout & occupancy disclaimer note */}
              <div className="py-2.5 px-4 sm:px-6 bg-black/[0.02] border-t border-black/5 text-center">
                <p className="text-[11px] text-neutral-500 max-w-2xl mx-auto leading-relaxed">
                  {t(
                    "Nota: Las distribuciones arquitectónicas, mobiliario y aforos corresponden a configuraciones específicas de planta (operativa, privada o con sanitario). La unidad base estándar se suministra en planta abierta.",
                    "Notice: Architectural layouts, workstations, and recommended occupancy correspond to specific interior floor plans (open, private, or with restroom). Standard base units are delivered in open plan."
                  )}
                </p>
              </div>

              {/* Fila 7: Enlace directo y cotización de cada modelo */}
              <div className="py-5 px-3 sm:px-6">
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-[#86868b] block text-center mb-3">
                  {t("Cotización Directa y Ficha Técnica", "Direct Quote & Spec Sheet")}
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-8 text-center items-center">
                  <div className="flex flex-col items-center gap-2 max-w-xs mx-auto w-full">
                    <a
                      href={`https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        language === "en"
                          ? `Hello, I would like to quote ${modelA.titleEn || modelA.title || modelA.modelCode} (${modelA.modelCode}) from the CAPELTON comparator.`
                          : `Hola, me interesa cotizar la ${modelA.title || modelA.modelCode} (${modelA.modelCode}) que revisé en el comparador de CAPELTON.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-department="ventas"
                      data-tracking-context={`duo_quote_bottom_${modelA.slug}`}
                      onClick={() => trackWhatsAppClick("ventas", `duo_quote_bottom_${modelA.slug}`)}
                      className="w-full py-2.5 px-2.5 sm:px-4 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white font-bold text-[11px] sm:text-sm text-center leading-tight transition-all shadow-2xs hover:shadow flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                      <span>{t("Cotizar este modelo", "Quote this model")}</span>
                    </a>
                    <Link
                      href={`/modelos/${modelA.slug}`}
                      className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-white hover:bg-black hover:text-white border border-black/15 text-[11px] sm:text-xs font-semibold text-black transition-all shadow-2xs group/btn"
                    >
                      <span>{t("Ver ficha completa", "View full specs")}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 transition-all" />
                    </Link>
                  </div>
                  <div className="flex flex-col items-center gap-2 max-w-xs mx-auto w-full">
                    <a
                      href={`https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        language === "en"
                          ? `Hello, I would like to quote ${modelB.titleEn || modelB.title || modelB.modelCode} (${modelB.modelCode}) from the CAPELTON comparator.`
                          : `Hola, me interesa cotizar la ${modelB.title || modelB.modelCode} (${modelB.modelCode}) que revisé en el comparador de CAPELTON.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-department="ventas"
                      data-tracking-context={`duo_quote_bottom_${modelB.slug}`}
                      onClick={() => trackWhatsAppClick("ventas", `duo_quote_bottom_${modelB.slug}`)}
                      className="w-full py-2.5 px-2.5 sm:px-4 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white font-bold text-[11px] sm:text-sm text-center leading-tight transition-all shadow-2xs hover:shadow flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                      <span>{t("Cotizar este modelo", "Quote this model")}</span>
                    </a>
                    <Link
                      href={`/modelos/${modelB.slug}`}
                      className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-white hover:bg-black hover:text-white border border-black/15 text-[11px] sm:text-xs font-semibold text-black transition-all shadow-2xs group/btn"
                    >
                      <span>{t("Ver ficha completa", "View full specs")}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 transition-all" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
      {/* Lightbox Modal for Architectural Floor Plans */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-3xl p-5 sm:p-7 shadow-2xl border border-black/10 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between pb-4 border-b border-black/10 mb-4">
              <div>
                <h4 className="text-lg sm:text-xl font-bold text-black">{lightboxImage.title}</h4>
                {lightboxImage.subtitle && (
                  <p className="text-xs text-[#86868b] mt-0.5">{lightboxImage.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-black transition-colors cursor-pointer"
                aria-label="Cerrar vista ampliada"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative w-full h-[55vh] sm:h-[65vh] flex items-center justify-center bg-black/[0.02] rounded-2xl p-4">
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.title}
                fill
                sizes="(max-width: 1280px) 90vw, 1200px"
                className="object-contain filter contrast-110 drop-shadow-md"
              />
            </div>
            <div className="mt-4 text-center">
              <span className="text-[11px] text-[#86868b] tracking-wider uppercase font-medium">
                {t("Distribución oficial a escala para revisión técnica", "Official scaled architectural layout for technical review")}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
