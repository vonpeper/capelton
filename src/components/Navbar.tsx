"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MessageCircle,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Building2,
  Shield,
  Bed,
  Bath,
  Utensils,
  Box,
  Warehouse,
  HeartPulse,
  Phone,
} from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";
import { CONTACT_INFO, getCommercialWhatsAppUrl } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";

interface NavCategoryItem {
  id: string;
  name: string;
  nameEn?: string;
  models: string;
  modelsEn?: string;
  badge: string;
  badgeEn?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const categoriesList: NavCategoryItem[] = [
  {
    id: "oficinas",
    name: "Oficinas Móviles",
    models: "8 modelos",
    badge: "Línea Insignia",
    icon: Building2,
  },
  {
    id: "casetas",
    name: "Casetas",
    models: "2 modelos",
    badge: "Control de Acceso",
    icon: Shield,
  },
  {
    id: "dormitorios",
    name: "Dormitorios Móviles",
    models: "7 modelos",
    badge: "Campamentos",
    icon: Bed,
  },
  {
    id: "sanitarios",
    name: "Sanitarios Móviles",
    models: "3 modelos",
    badge: "Grado Sanitario",
    icon: Bath,
  },
  {
    id: "comedores",
    name: "Comedores Móviles",
    models: "3 modelos",
    badge: "Industrial",
    icon: Utensils,
  },
  {
    id: "contenedores",
    name: "Minibodegas",
    models: "3 modelos",
    badge: "Resguardo en Sitio",
    icon: Box,
  },
  {
    id: "consultorios",
    name: "Consultorios Móviles",
    models: "4 modelos",
    badge: "Salud Ocupacional",
    icon: HeartPulse,
  },
  {
    id: "edificios-modulares",
    name: "Edificios Modulares",
    nameEn: "Modular Buildings",
    models: "A la medida",
    modelsEn: "Multi-Unit",
    badge: "Alta Escala",
    badgeEn: "High Scale",
    icon: Warehouse,
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();
  const pathname = usePathname();
  const activeCategoriesList = categoriesList;
  const ventaWaUrl = getCommercialWhatsAppUrl("venta", language);
  const rentaWaUrl = getCommercialWhatsAppUrl("renta", language);

  const isExcluded = Boolean(
    pathname?.startsWith("/cms") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/us") ||
    pathname?.startsWith("/models") ||
    (typeof window !== "undefined" &&
      (window.location.hostname.includes("capelton.us") ||
        window.location.hostname.startsWith("us.")))
  );

  useEffect(() => {
    if (isExcluded) return;
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    let cleanup = () => {};

    const registerScroll = () => {
      window.addEventListener("scroll", handleScroll, { passive: true });
      cleanup = () => window.removeEventListener("scroll", handleScroll);
    };

    if (typeof window !== "undefined") {
      if (document.readyState === "complete") {
        if ("requestIdleCallback" in window) {
          (window as any).requestIdleCallback(registerScroll, { timeout: 1500 });
        } else {
          setTimeout(registerScroll, 100);
        }
      } else {
        window.addEventListener("load", registerScroll, { once: true });
      }
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cleanup();
    };
  }, [isExcluded]);

  useEffect(() => {
    if (isExcluded || !categoriesDropdownOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCategoriesDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isExcluded, categoriesDropdownOpen]);

  if (isExcluded) {
    return null;
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-black/8 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
          : "bg-white/70 backdrop-blur-md border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 lg:gap-6">
          <Link href="/" className="flex items-center group shrink-0 mr-2 xl:mr-6" aria-label="Capelton México">
            <Image
              src="/images/logo-capelton-nav.webp"
              alt="Capelton México"
              width={160}
              height={26}
              priority
              className="h-[22px] sm:h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation Links (Prioritized Commercial Architecture - Punto 19) */}
          <nav
            aria-label={t("Navegación principal", "Primary navigation")}
            className="hidden lg:flex items-center gap-4 xl:gap-7 text-[13px] font-medium tracking-normal text-[#515154]"
          >
            {/* 1. Productos (#catalogo + Megamenu) */}
            <div
              ref={dropdownRef}
              className="relative flex items-center gap-0.5"
              onMouseEnter={() => setCategoriesDropdownOpen(true)}
              onMouseLeave={() => setCategoriesDropdownOpen(false)}
            >
              <Link
                href="/#catalogo"
                onClick={() => setCategoriesDropdownOpen(false)}
                className={`whitespace-nowrap transition-colors duration-150 py-1 ${
                  categoriesDropdownOpen ? "text-black" : "text-[#515154] hover:text-black"
                }`}
              >
                {t("Productos", "Products")}
              </Link>
              <button
                type="button"
                onClick={() => setCategoriesDropdownOpen(!categoriesDropdownOpen)}
                className="p-0.5 rounded hover:bg-black/5 transition-colors duration-150 cursor-pointer"
                aria-expanded={categoriesDropdownOpen}
                aria-label={t("Desplegar líneas de productos", "Toggle product lines")}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    categoriesDropdownOpen ? "rotate-180 text-capelton-green" : "text-[#86868b]"
                  }`}
                />
              </button>

              {/* Desktop Floating Megamenu Dropdown */}
              {categoriesDropdownOpen && (
                <div className="absolute top-full -left-16 xl:-left-10 pt-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="w-[660px] max-w-[90vw] bg-white/95 backdrop-blur-2xl rounded-3xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.14)] border border-black/8 select-none">
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-black/6">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-capelton-green" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-black">
                          {t("Líneas de Espacios Modulares", "Modular Spaces Lines")}
                        </span>
                        <span className="text-[10px] text-[#86868b] font-normal normal-case">
                          {t("(Soluciones para cada operación)", "(Solutions for every operation)")}
                        </span>
                      </div>
                      <Link
                        href="/#catalogo"
                        onClick={() => setCategoriesDropdownOpen(false)}
                        className="text-[11px] font-semibold text-[#0066cc] hover:underline flex items-center gap-1 normal-case"
                      >
                        <span>{t("Ver catálogo completo", "View full catalog")}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>

                    {/* 2-Column Categories Grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {activeCategoriesList.map((cat) => {
                        const displayName: string = language === "en" && cat.nameEn ? cat.nameEn : t(cat.name);
                        const displayBadge: string = language === "en" && cat.badgeEn ? cat.badgeEn : t(cat.badge);
                        const displayModels: string = language === "en" && cat.modelsEn ? cat.modelsEn : t(cat.models);
                        const targetHref = `/#cat-${cat.id}`;

                        return (
                          <Link
                            key={cat.id}
                            href={targetHref}
                            onClick={() => setCategoriesDropdownOpen(false)}
                            className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[#f5f5f7] transition-all duration-150 group text-left"
                          >
                            <div className="w-9 h-9 rounded-xl bg-capelton-green/10 text-capelton-green flex items-center justify-center shrink-0 group-hover:bg-capelton-green group-hover:text-white transition-colors duration-200">
                              <cat.icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-black group-hover:text-capelton-green transition-colors truncate normal-case">
                                  {displayName}
                                </span>
                                <span className="text-[9px] font-medium px-1.5 py-0.2 rounded-full bg-black/[0.04] text-[#86868b] shrink-0 normal-case">
                                  {displayBadge}
                                </span>
                              </div>
                              <span className="text-[11px] text-[#6e6e73] font-normal block truncate normal-case">
                                {displayModels} • {t("Despliegue en obra", "Site deployment")}
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Bottom Quick Advice Bar */}
                    <div className="mt-3 pt-3 border-t border-black/6 flex items-center justify-between text-[11px] text-[#6e6e73] px-1 normal-case">
                      <span>{t("¿Requieres dimensiones especiales o especificación a medida?", "Need custom dimensions or bespoke engineering?")}</span>
                      <a
                        href={ventaWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-department="ventas"
                        data-tracking-context="navbar_quick_advice"
                        className="font-semibold text-capelton-green hover:underline flex items-center gap-1"
                      >
                        <span>{t("Asesoría Técnica Directa", "Direct Technical Support")}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Custom Design */}
            <Link
              href="/#custom-design"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1"
            >
              Custom Design
            </Link>

            {/* 3. Proyectos */}
            <Link
              href="/#proyectos"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1"
            >
              {t("Proyectos", "Projects")}
            </Link>

            {/* 4. Cómo fabricamos */}
            <Link
              href="/#como-fabricamos"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1"
            >
              {t("Cómo fabricamos", "How We Build")}
            </Link>

            {/* 5. Nosotros */}
            <Link
              href="/nosotros"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1"
            >
              {t("Nosotros", "About")}
            </Link>
          </nav>

          {/* Desktop Commercial Sticky CTAs (Venta & Renta) & Language Switcher */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href={CONTACT_INFO.ventas.telHref}
              data-department="ventas"
              data-tracking-context="navbar_desktop_phone"
              title={language === "en" ? "Call Sales: +52 55 2964 0104" : "Llamar directo: 55 2964 0104"}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#1d1d1f] bg-black/[0.04] hover:bg-black/[0.08] border border-black/8 transition-all whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-capelton-green" />
              <span>{CONTACT_INFO.ventas.phone}</span>
            </a>

            <a
              href={ventaWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-department="ventas"
              data-tracking-context="navbar_cta_venta"
              title={language === "en" ? "WhatsApp Sales: +52 55 2964 0104" : "WhatsApp Venta Directa: 55 2964 0104"}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-capelton-green hover:bg-capelton-darkgreen border border-transparent transition-all shadow-[0_2px_10px_rgba(0,177,64,0.28)] whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
              <span>{t("Venta", "Sales")}</span>
            </a>

            <a
              href={rentaWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-department="rentas"
              data-tracking-context="navbar_cta_renta"
              title={language === "en" ? "WhatsApp Rentals: +52 55 2964 0104" : "WhatsApp Renta de Unidades: 55 2964 0104"}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#111827] hover:bg-black border border-black/15 transition-all shadow-[0_2px_10px_rgba(17,24,39,0.2)] whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-capelton-green shrink-0" />
              <span>{t("Renta", "Rentals")}</span>
            </a>

            {/* Selector de Idioma con ambas banderas: México y USA */}
            <LanguageSwitcher />
          </div>

          {/* Mobile & Tablet controls */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-black hover:bg-black/5 transition-colors touch-manipulation"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet dropdown menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-4 border-t border-black/10 flex flex-col gap-3.5 animate-fade-in bg-white/95 p-4 rounded-2xl shadow-xl max-h-[80dvh] overflow-y-auto">
            {/* 1. Productos (#catalogo + sub-categories accordion) */}
            <div className="flex flex-col border-b border-black/5 pb-2">
              <div className="flex items-center justify-between">
                <Link
                  href="/#catalogo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-black hover:text-capelton-green py-1.5 flex-1"
                >
                  {t("Productos", "Products")}
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
                  aria-expanded={mobileCategoriesOpen}
                  aria-label={t("Desplegar líneas de productos", "Toggle product lines")}
                  className="p-1.5 rounded-lg hover:bg-black/5 text-[#86868b]"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileCategoriesOpen ? "rotate-180 text-capelton-green" : ""
                    }`}
                  />
                </button>
              </div>
              {mobileCategoriesOpen && (
                <div className="grid grid-cols-1 gap-1.5 pl-3 pt-1.5 pb-1 border-l-2 border-capelton-green/40 mt-1 animate-in fade-in duration-200">
                  {activeCategoriesList.map((cat) => {
                    const displayName: string = language === "en" && cat.nameEn ? cat.nameEn : t(cat.name);
                    const displayModels: string = language === "en" && cat.modelsEn ? cat.modelsEn : t(cat.models);
                    const targetHref = `/#cat-${cat.id}`;

                    return (
                      <Link
                        key={cat.id}
                        href={targetHref}
                        onClick={() => {
                          setMobileCategoriesOpen(false);
                          setMobileMenuOpen(false);
                        }}
                        className="flex items-center justify-between py-1.5 text-xs font-medium text-[#515154] hover:text-capelton-green group"
                      >
                        <span className="flex items-center gap-2">
                          <cat.icon className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                          <span className="text-black group-hover:text-capelton-green font-semibold">
                            {displayName}
                          </span>
                        </span>
                        <span className="text-[10px] text-[#86868b]">
                          {displayModels}
                        </span>
                      </Link>
                    );
                  })}
                  <Link
                    href="/#catalogo"
                    onClick={() => {
                      setMobileCategoriesOpen(false);
                      setMobileMenuOpen(false);
                    }}
                    className="text-[11px] font-semibold text-[#0066cc] pt-1.5 flex items-center gap-1"
                  >
                    <span>{t("Ver catálogo completo →", "View full catalog →")}</span>
                  </Link>
                </div>
              )}
            </div>

            {/* 2. Custom Design */}
            <Link
              href="/#custom-design"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green py-1 flex items-center justify-between"
            >
              <span>Custom Design</span>
              <span className="text-[10px] bg-black/5 text-[#515154] font-medium px-2 py-0.5 rounded-full">
                {t("A la medida", "Tailored")}
              </span>
            </Link>

            {/* 3. Proyectos */}
            <Link
              href="/#proyectos"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green py-1"
            >
              {t("Proyectos", "Projects")}
            </Link>

            {/* 4. Cómo fabricamos */}
            <Link
              href="/#como-fabricamos"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green py-1 flex items-center justify-between"
            >
              <span>{t("Cómo fabricamos", "How We Build")}</span>
              <span className="text-[10px] bg-capelton-green/10 text-capelton-green font-bold px-2 py-0.5 rounded-full">
                {t("Fichas Técnicas", "Spec Sheets")}
              </span>
            </Link>

            {/* 5. Nosotros */}
            <Link
              href="/nosotros"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green py-1"
            >
              {t("Nosotros", "About")}
            </Link>

            <div className="pt-3 border-t border-black/8 flex flex-col gap-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={ventaWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-department="ventas"
                  data-tracking-context="navbar_mobile_venta"
                  className="w-full text-center py-2.5 rounded-full text-xs font-bold text-white bg-capelton-green shadow-md hover:bg-capelton-darkgreen transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>{t("Venta", "Sales")}</span>
                </a>
                <a
                  href={rentaWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-department="rentas"
                  data-tracking-context="navbar_mobile_renta"
                  className="w-full text-center py-2.5 rounded-full text-xs font-bold text-white bg-[#111827] hover:bg-black border border-black/15 shadow-md transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-capelton-green" />
                  <span>{t("Renta", "Rentals")}</span>
                </a>
              </div>
              <a
                href={CONTACT_INFO.ventas.telHref}
                data-department="ventas"
                data-tracking-context="navbar_mobile_phone"
                className="w-full text-center py-2.5 rounded-full text-xs font-bold text-black bg-black/[0.04] hover:bg-black/[0.08] border border-black/10 transition-colors flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-capelton-green" />
                <span>{t("Llamar al 55 2964 0104", "Call +52 55 2964 0104")}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
