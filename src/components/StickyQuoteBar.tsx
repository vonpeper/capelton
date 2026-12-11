"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  COMMERCIAL_WHATSAPP_NUMBER,
  getCommercialWhatsAppUrl,
  getProductBySlug,
} from "@/lib/data";
import { isModelRentable } from "@/lib/modality";
import { sendGTMEvent } from "@/lib/gtm";

const COOKIE_BANNER_SELECTORS = [
  '[role="dialog"][aria-label*="cookie" i]',
  '[role="dialog"][aria-label*="privacidad" i]',
  "[data-cookie-banner]",
  "[data-cookie-consent]",
  "#CybotCookiebotDialog",
  ".cky-consent-container",
  ".cc-window:not(.cc-invisible)",
].join(",");

/**
 * ITEM Permanente de Cotización (Punto 09)
 * - Compact sticky bottom action bar optimized for mobile & tablet (< lg)
 * - On pages with Hero CTAs (Home), remains hidden while Hero VENTA/RENTA buttons are visible,
 *   then appears persistently once the user scrolls past them
 * - Coordinated z-index (z-40) and bottom clearance with cookie dialogs
 */
export default function StickyQuoteBar() {
  const { t, language } = useLanguage();
  const pathname = usePathname();
  const hasHeroCtasRoute = pathname === "/" || pathname === "/preview";
  const [cookieBannerActive, setCookieBannerActive] = useState(false);
  const [heroCtasVisible, setHeroCtasVisible] = useState(hasHeroCtasRoute);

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
    if (isExcluded || typeof document === "undefined") return;

    const checkCookieDialogs = () => {
      const match = document.querySelector(COOKIE_BANNER_SELECTORS);
      setCookieBannerActive(Boolean(match));
    };

    checkCookieDialogs();

    const observer = new MutationObserver(checkCookieDialogs);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "hidden"],
    });

    return () => observer.disconnect();
  }, [isExcluded]);

  useEffect(() => {
    if (isExcluded || typeof document === "undefined") {
      setHeroCtasVisible(false);
      return;
    }

    const heroCtasEl = document.querySelector('[data-hero-ctas="true"]');
    if (!heroCtasEl) {
      setHeroCtasVisible(false);
      return;
    }

    const syncInitialVisibility = () => {
      const rect = heroCtasEl.getBoundingClientRect();
      const visibleBelowHeader = rect.bottom > 64 && rect.top < window.innerHeight;
      setHeroCtasVisible(visibleBelowHeader);
    };

    syncInitialVisibility();

    const heroObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setHeroCtasVisible(entry.isIntersecting);
      },
      {
        rootMargin: "-64px 0px 0px 0px",
        threshold: 0.05,
      }
    );

    heroObserver.observe(heroCtasEl);
    window.addEventListener("resize", syncInitialVisibility, { passive: true });

    return () => {
      heroObserver.disconnect();
      window.removeEventListener("resize", syncInitialVisibility);
    };
  }, [isExcluded, pathname]);

  if (isExcluded) {
    return null;
  }

  const modelSlugMatch = pathname?.match(/^\/modelos\/([^/]+)/);
  const currentModel = modelSlugMatch ? getProductBySlug(modelSlugMatch[1]) : undefined;
  const showRenta = currentModel ? isModelRentable(currentModel) : true;
  const modelLabel = currentModel
    ? (language === "en" ? currentModel.titleEn || currentModel.title : currentModel.title)
    : null;

  const ventaWaUrl = modelLabel
    ? `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
        language === "en"
          ? `Hello, I am interested in PURCHASING model ${modelLabel}.`
          : `Hola, me interesa cotizar la VENTA (compra) del modelo ${modelLabel}.`
      )}`
    : getCommercialWhatsAppUrl("venta", language);

  const rentaWaUrl = modelLabel
    ? `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
        language === "en"
          ? `Hello, I am interested in RENTING model ${modelLabel}.`
          : `Hola, me interesa cotizar la RENTA del modelo ${modelLabel}.`
      )}`
    : getCommercialWhatsAppUrl("renta", language);

  const isVisible = !cookieBannerActive && !heroCtasVisible;

  return (
    <aside
      aria-label={t("Acceso rápido de cotización Venta y Renta", "Quick Sale and Rental Quote Bar")}
      aria-hidden={!isVisible}
      className={`fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-xl border-t border-black/10 shadow-[0_-8px_28px_rgba(0,0,0,0.08)] transition-all duration-200 select-none ${
        isVisible
          ? "translate-y-0 opacity-100 visible"
          : "translate-y-full opacity-0 pointer-events-none invisible"
      }`}
    >
      <div className="max-w-xl mx-auto px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom,0px))]">
        <div className={`grid gap-2.5 ${showRenta ? "grid-cols-2" : "grid-cols-1"}`}>
          {/* VENTA - Verde institucional CAPELTON (#00B140) */}
          <a
            href={ventaWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-department="ventas"
            data-tracking-context="cta_sticky_venta"
            onClick={() =>
              sendGTMEvent("cta_sticky_venta", {
                department: "ventas",
                cta_location: "sticky_quote_bar",
                channel: "whatsapp",
              })
            }
            title={t("WhatsApp Ventas: 55 2964 0104", "WhatsApp Sales: +52 55 2964 0104")}
            className="h-11 px-4 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_4px_14px_rgba(0,177,64,0.3)] flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4 fill-white shrink-0" />
            <span>
              {showRenta ? t("VENTA", "BUY") : t("VENTA · COTIZAR MODELO", "BUY · QUOTE MODEL")}
            </span>
          </a>

          {/* RENTA - Negro profundo / gris carbón (#111827) (Solo cuando aplica modalidad) */}
          {showRenta && (
            <a
              href={rentaWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-department="rentas"
              data-tracking-context="cta_sticky_renta"
              onClick={() =>
                sendGTMEvent("cta_sticky_renta", {
                  department: "rentas",
                  cta_location: "sticky_quote_bar",
                  channel: "whatsapp",
                })
              }
              title={t("WhatsApp Rentas: 55 2964 0104", "WhatsApp Rentals: +52 55 2964 0104")}
              className="h-11 px-4 rounded-full bg-[#111827] hover:bg-black text-white border border-neutral-800 font-bold text-xs sm:text-sm tracking-wide shadow-[0_4px_14px_rgba(17,24,39,0.2)] flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 text-capelton-green shrink-0" />
              <span>{t("RENTA", "RENT")}</span>
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
