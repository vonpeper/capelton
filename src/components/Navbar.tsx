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
import { CONTACT_INFO } from "@/lib/data";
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

const usCategoriesList: NavCategoryItem[] = [
  {
    id: "oficinas",
    name: "Oficinas Móviles",
    nameEn: "Mobile Offices",
    models: "2 modelos",
    modelsEn: "2 models",
    badge: "Línea Insignia",
    badgeEn: "Flagship Line",
    icon: Building2,
  },
  {
    id: "casetas",
    name: "Casetas",
    nameEn: "Portable Booths",
    models: "1 modelo",
    modelsEn: "1 model",
    badge: "Control de Acceso",
    badgeEn: "Access Control",
    icon: Shield,
  },
  {
    id: "edificios-modulares",
    name: "Edificios Modulares",
    nameEn: "Modular Buildings",
    models: "Multi-módulo",
    modelsEn: "Multi-Unit",
    badge: "Alta Escala",
    badgeEn: "High Scale",
    icon: Warehouse,
  },
  {
    id: "proyectos-especiales",
    name: "Proyectos a la Medida",
    nameEn: "Custom Built-to-Suit",
    models: "Ingeniería directa",
    modelsEn: "Bespoke Builds",
    badge: "A la Medida",
    badgeEn: "Tailored Specs",
    icon: Box,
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

          {/* Desktop Navigation Links (Ordered strictly according to page scroll flow) */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-[13px] font-medium tracking-normal text-[#515154]">
            {/* 1. Cómo construimos (Section 2 on page) */}
            <Link
              href="/#como-construimos"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1"
            >
              {t("Cómo construimos", "How We Build")}
            </Link>

            {/* 2. Comparador (Section 3 on page) */}
            <Link
              href="/#comparador"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1"
            >
              {t("Comparador", "Comparator")}
            </Link>

            {/* 3. Catálogo / Líneas de Producto (Section 4 on page) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setCategoriesDropdownOpen(true)}
              onMouseLeave={() => setCategoriesDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCategoriesDropdownOpen(!categoriesDropdownOpen)}
                className={`flex items-center gap-1 whitespace-nowrap transition-colors duration-150 py-1 ${
                  categoriesDropdownOpen ? "text-black" : "text-[#515154] hover:text-black"
                }`}
                aria-expanded={categoriesDropdownOpen}
              >
                <span>{t("Catálogo", "Catalog")}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    categoriesDropdownOpen ? "rotate-180 text-capelton-green" : "text-[#86868b]"
                  }`}
                />
              </button>

              {/* Desktop Floating Megamenu Dropdown */}
              {categoriesDropdownOpen && (
                <div className="absolute top-full -left-20 xl:-left-12 pt-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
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
                        href="/#categorias"
                        onClick={() => setCategoriesDropdownOpen(false)}
                        className="text-[11px] font-semibold text-[#0066cc] hover:underline flex items-center gap-1 normal-case"
                      >
                        <span>{t("Ver sección completa", "View full section")}</span>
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
                        href="https://wa.link/n81wvt"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick("ventas", "navbar_quick_advice")}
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

            {/* 3. Top 6 Más Vendidos (Section 5 on page) */}
            <Link
              href="/#modelos"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1 flex items-center gap-1"
            >
              <span>{t("Top 6", "Top 6")}</span>
            </Link>

            {/* 4. Proyectos Reales (Section 7 on page) */}
            <Link
              href="/#proyectos"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1"
            >
              {t("Proyectos", "Projects")}
            </Link>

            {/* 5. Cotización Venta / Renta (Section 8 on page) */}
            <Link
              href="/#modalidades"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1 font-semibold text-black"
            >
              {t("Cotización", "Quote")}
            </Link>

            {/* 6. Nosotros (Separate company page) */}
            <Link
              href="/nosotros"
              className="whitespace-nowrap hover:text-black transition-colors duration-150 py-1"
            >
              {t("Nosotros", "About")}
            </Link>
          </nav>

          {/* CTA Buttons & Language Switcher (Ventas & Rentas) */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <a
              href="tel:+525529640104"
              title={language === "en" ? "Call Sales: +52 55 2964 0104" : "Llamar directo: 55 2964 0104"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#1d1d1f] bg-black/[0.04] hover:bg-black/[0.08] border border-black/8 transition-all whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-capelton-green" />
              <span className="hidden xl:inline">55 2964 0104</span>
              <span className="xl:hidden">{t("Llamar", "Call")}</span>
            </a>

            <a
              href={CONTACT_INFO.ventas.waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("ventas", "navbar_desktop_cta")}
              title={language === "en" ? "WhatsApp Sales: +52 55 2964 0104" : "WhatsApp Ventas Directas: 55 2964 0104"}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all shadow-[0_2px_8px_rgba(0,177,64,0.25)] whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>{t("Ventas", "Sales")}</span>
            </a>

            <a
              href={CONTACT_INFO.rentas.waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("rentas", "navbar_desktop_cta")}
              title={language === "en" ? "WhatsApp Rentals: +52 55 7948 3632" : "WhatsApp Rentas y Arrendamiento: 55 7948 3632"}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#1d1d1f] bg-black/[0.04] hover:bg-black/[0.08] border border-black/8 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-capelton-green" />
              <span>{t("Rentas", "Rentals")}</span>
            </a>

            {/* Selector de Idioma con ambas banderas: México y USA */}
            <LanguageSwitcher />
          </div>

          {/* Mobile controls */}
          <div className="lg:hidden flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageSwitcher className="sm:hidden" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 rounded-lg text-black hover:bg-black/5 transition-colors touch-manipulation"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-black/10 flex flex-col gap-4 animate-fade-in bg-white/95 p-4 rounded-2xl shadow-xl">
            {/* 1. Cómo construimos (Section 2) */}
            <Link
              href="/#como-construimos"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green flex items-center justify-between"
            >
              <span>{t("Cómo construimos", "How We Build")}</span>
              <span className="text-[10px] bg-capelton-green/10 text-capelton-green font-bold px-2 py-0.5 rounded-full">
                {t("Ficha & Anatomía", "Specs & Engineering")}
              </span>
            </Link>

            {/* 2. Comparador (Section 3) */}
            <Link
              href="/#comparador"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green flex items-center justify-between"
            >
              <span>{t("Comparador", "Comparator")}</span>
              <span className="text-[10px] bg-black/5 text-[#515154] font-medium px-2 py-0.5 rounded-full">
                {t("Dúo", "Compare")}
              </span>
            </Link>

            {/* 3. Categorías / Soluciones Accordion (Section 4) */}
            <div className="flex flex-col border-y border-black/5 py-1">
              <button
                type="button"
                onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
                className="text-sm font-semibold text-black hover:text-capelton-green flex items-center justify-between py-1.5"
              >
                <span>{t("Catálogo", "Catalog")}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#86868b] transition-transform duration-200 ${
                    mobileCategoriesOpen ? "rotate-180 text-capelton-green" : ""
                  }`}
                />
              </button>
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
                    href="/#categorias"
                    onClick={() => {
                      setMobileCategoriesOpen(false);
                      setMobileMenuOpen(false);
                    }}
                    className="text-[11px] font-semibold text-[#0066cc] pt-1.5 flex items-center gap-1"
                  >
                    <span>{t("Ver sección general en Home →", "View all in Home →")}</span>
                  </Link>
                </div>
              )}
            </div>

            {/* 3. Top 6 Más Vendidos (Section 5) */}
            <Link
              href="/#modelos"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green flex items-center justify-between"
            >
              <span>{t("Top 6", "Top 6")}</span>
              <span className="text-[10px] bg-capelton-green/10 text-capelton-green font-bold px-2 py-0.5 rounded-full">
                {t("Más Vendidos", "Best Sellers")}
              </span>
            </Link>

            {/* 4. Proyectos (Section 7) */}
            <Link
              href="/#proyectos"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green"
            >
              {t("Proyectos", "Projects")}
            </Link>

            {/* 5. Cotización (Section 8) */}
            <Link
              href="/#modalidades"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green"
            >
              {t("Cotización", "Request a Quote")}
            </Link>

            {/* 6. Nosotros (Company Page) */}
            <Link
              href="/nosotros"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-black hover:text-capelton-green"
            >
              {t("Nosotros", "About")}
            </Link>
            <div className="pt-3 border-t border-black/8 flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-[#515154]">{t("Idioma / Language", "Language / Idioma")}</span>
                <LanguageSwitcher />
              </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={CONTACT_INFO.ventas.waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick("ventas", "navbar_mobile_menu")}
                    className="w-full text-center py-2.5 rounded-full text-xs font-bold text-white bg-capelton-green shadow-md hover:bg-capelton-darkgreen transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    <span>{t("Ventas", "Sales")}</span>
                  </a>
                  <a
                    href={CONTACT_INFO.rentas.waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick("rentas", "navbar_mobile_menu")}
                    className="w-full text-center py-2.5 rounded-full text-xs font-bold text-black bg-black/[0.05] hover:bg-black/[0.08] border border-black/10 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-capelton-green" />
                    <span>{t("Rentas", "Rentals")}</span>
                  </a>
                </div>
                <a
                  href="tel:+525529640104"
                  className="w-full text-center py-2.5 rounded-full text-xs font-bold text-black bg-black/[0.04] hover:bg-black/[0.08] border border-black/10 transition-colors flex items-center justify-center gap-1.5 mt-2"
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
