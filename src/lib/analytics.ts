/**
 * Capelton México - Módulo de Analítica y Telemetría
 * 
 * NOTA DE ARQUITECTURA:
 * Toda la telemetría, eventos y conversiones pasan exclusivamente a través de Google Tag Manager (GTM)
 * mediante `sendGTMEvent` y `window.dataLayer`.
 * Se han eliminado las llamadas directas a gtag.js para evitar eventos duplicados y optimizar
 * los Core Web Vitals en el hilo principal.
 */

import { GOOGLE_CONFIG } from "@/config/google";
import {
  sendGTMEvent,
  trackWhatsAppClick as gtmTrackWhatsAppClick,
  trackPhoneCallClick as gtmTrackPhoneCallClick,
  trackEmailClick as gtmTrackEmailClick,
  trackFichaTecnicaClick as gtmTrackFichaTecnicaClick,
  trackQuoteFormSubmit as gtmTrackQuoteFormSubmit,
} from "./gtm";

export {
  sendGTMEvent,
  trackWhatsAppClick,
  trackPhoneCallClick,
  trackEmailClick,
  trackFichaTecnicaClick,
  trackQuoteFormSubmit,
} from "./gtm";

// Constantes de configuración expuestas
export const GTM_ID = GOOGLE_CONFIG.gtmId;

/**
 * Dispara un evento genérico hacia la capa de datos de Google Tag Manager
 */
export function trackEvent(eventName: string, eventParams: Record<string, any> = {}) {
  sendGTMEvent(eventName, eventParams);
}

/**
 * Evento estándar GA4 / GTM al visualizar un producto o modelo modular
 */
export function trackViewItem(item: { id: string; name: string; category?: string }) {
  sendGTMEvent("view_item", {
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
      },
    ],
  });
}

/**
 * Evento para cambio de página en GTM
 */
export function trackPageView(url: string, title?: string) {
  sendGTMEvent("page_view", {
    page_location: url,
    page_title: title || (typeof document !== "undefined" ? document.title : ""),
  });
}
