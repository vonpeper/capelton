import { GOOGLE_CONFIG } from "@/config/google";

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

// Exportamos constantes retrocompatibles derivadas de GOOGLE_CONFIG
export const GTM_ID = GOOGLE_CONFIG.gtmId;
export const GOOGLE_ADS_ID = GOOGLE_CONFIG.googleAdsId;
export const GA_MEASUREMENT_ID = GOOGLE_CONFIG.gaMeasurementId;

// Caché de deduplicación para evitar registrar dos veces el mismo clic en menos de 500ms
let lastEventKey = "";
let lastEventTimestamp = 0;

/**
 * Dispara un evento a window.dataLayer (Google Tag Manager) y window.gtag (Google Ads & GA4)
 */
export function trackEvent(eventName: string, eventParams: Record<string, any> = {}) {
  if (typeof window === "undefined") return;

  const eventKey = `${eventName}_${JSON.stringify(eventParams)}`;
  const now = Date.now();
  if (now - lastEventTimestamp < 500 && lastEventKey === eventKey) {
    return;
  }
  lastEventTimestamp = now;
  lastEventKey = eventKey;

  // 1. Google Tag Manager dataLayer push
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    send_to: eventParams.send_to || GOOGLE_CONFIG.googleAdsId,
    ...(GOOGLE_CONFIG.gaMeasurementId ? { ga_measurement_id: GOOGLE_CONFIG.gaMeasurementId } : {}),
    ...eventParams,
  });

  // 2. Google Ads y GA4 directo via gtag
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      send_to: eventParams.send_to || GOOGLE_CONFIG.googleAdsId,
      ...eventParams,
    });
  }
}

/**
 * Evento de conversión al interactuar con cualquier enlace o botón de WhatsApp
 */
export function trackWhatsAppClick(
  department: "ventas" | "rentas",
  context: string = "general"
) {
  const specificEvent = `whatsapp_${department}_conversion`;
  const adsLabel =
    department === "ventas"
      ? GOOGLE_CONFIG.conversionLabels.ventas
      : GOOGLE_CONFIG.conversionLabels.rentas;
  const adsSendTo = adsLabel
    ? `${GOOGLE_CONFIG.googleAdsId}/${adsLabel}`
    : GOOGLE_CONFIG.googleAdsId;

  // Disparador específico para Tags de GTM
  trackEvent(specificEvent, {
    conversion_type: "whatsapp",
    department,
    context,
    value: 1.0,
    currency: "MXN",
    send_to: adsSendTo,
  });

  // Disparador estándar de Google Ads / Analytics
  trackEvent("conversion", {
    send_to: adsSendTo,
    conversion_type: "whatsapp",
    department,
    context,
    value: 1.0,
    currency: "MXN",
  });

  // Disparador general de generación de prospecto (Lead) - Estándar GA4
  trackEvent("generate_lead", {
    lead_type: `whatsapp_${department}`,
    department,
    context,
    value: 1.0,
    currency: "MXN",
  });

  // Disparador estándar de contacto
  trackEvent("contact", {
    method: "whatsapp",
    department,
    context,
  });
}

/**
 * Evento de conversión al hacer clic en un enlace de llamada telefónica (tel:)
 */
export function trackPhoneCallClick(
  department: "ventas" | "rentas",
  phone: string,
  context: string = "phone_link"
) {
  const specificEvent = `call_${department}_conversion`;
  const adsLabel =
    department === "ventas"
      ? GOOGLE_CONFIG.conversionLabels.ventas
      : GOOGLE_CONFIG.conversionLabels.rentas;
  const adsSendTo = adsLabel
    ? `${GOOGLE_CONFIG.googleAdsId}/${adsLabel}`
    : GOOGLE_CONFIG.googleAdsId;

  trackEvent(specificEvent, {
    conversion_type: "phone_call",
    department,
    phone,
    context,
    value: 1.0,
    currency: "MXN",
    send_to: adsSendTo,
  });

  trackEvent("conversion", {
    send_to: adsSendTo,
    conversion_type: "phone_call",
    department,
    phone,
    context,
    value: 1.0,
    currency: "MXN",
  });

  trackEvent("generate_lead", {
    lead_type: `call_${department}`,
    department,
    phone,
    context,
  });
}

/**
 * Evento de contacto por correo electrónico (mailto:)
 */
export function trackEmailClick(email: string, context: string = "email_link") {
  trackEvent("email_contact_conversion", {
    conversion_type: "email",
    email,
    context,
  });

  trackEvent("generate_lead", {
    lead_type: "email",
    email,
    context,
  });
}

/**
 * Evento estándar GA4 al visualizar un producto o modelo modular
 */
export function trackViewItem(item: { id: string; name: string; category?: string }) {
  trackEvent("view_item", {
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
 * Evento para cambio de página manual o dinámico
 */
export function trackPageView(url: string, title?: string) {
  trackEvent("page_view", {
    page_location: url,
    page_title: title || (typeof document !== "undefined" ? document.title : ""),
  });
}
