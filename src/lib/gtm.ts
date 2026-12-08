/**
 * Helper centralizado para Google Tag Manager (GTM)
 * Toda la telemetría, eventos y conversiones del sitio pasan exclusivamente
 * a través de window.dataLayer para que GTM los despache hacia GA4 y Google Ads.
 */

type WindowWithDataLayer = typeof window & {
  dataLayer: Record<string, any>[];
};

/**
 * Dispara un evento seguro hacia la capa de datos (dataLayer) de Google Tag Manager
 */
export const sendGTMEvent = (event: string, data?: Record<string, any>) => {
  if (typeof window !== "undefined") {
    (window as WindowWithDataLayer).dataLayer =
      (window as WindowWithDataLayer).dataLayer || [];
    (window as WindowWithDataLayer).dataLayer.push({
      event,
      ...data,
    });
  }
};

// Deduplicación para evitar dobles registros de clics accidentales en menos de 500ms
let lastEventKey = "";
let lastEventTimestamp = 0;

export function sendDebouncedGTMEvent(
  event: string,
  data?: Record<string, any>,
  cooldownMs: number = 500
) {
  if (typeof window === "undefined") return;

  const eventKey = `${event}_${JSON.stringify(data || {})}`;
  const now = Date.now();
  if (now - lastEventTimestamp < cooldownMs && lastEventKey === eventKey) {
    return;
  }
  lastEventTimestamp = now;
  lastEventKey = eventKey;

  sendGTMEvent(event, data);
}

const WA_CONVERTED_KEY = "capelton_wa_unique_converted";
const CALL_CONVERTED_KEY = "capelton_call_unique_converted";

/**
 * Eventos estándar para WhatsApp (Ventas / Rentas) con Deduplicación de Sesión (México)
 */
export function trackWhatsAppClick(
  department: "ventas" | "rentas",
  context: string = "general"
) {
  let isFirstInSession = true;
  if (typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
    if (sessionStorage.getItem(WA_CONVERTED_KEY)) {
      isFirstInSession = false;
    } else {
      sessionStorage.setItem(WA_CONVERTED_KEY, "true");
    }
  }

  const specificEvent = `whatsapp_${department}_conversion`;

  const commonPayload = {
    conversion_type: "whatsapp",
    department,
    context,
    cta_location: context,
    is_unique_user_lead: isFirstInSession,
    value: 1.0,
    currency: "MXN",
    send_to: "AW-782994046/1CyrCJvP-7YaEP6UrvUC",
  };

  sendGTMEvent("whatsapp_click", {
    ...commonPayload,
    cta_location: context,
  });

  if (!isFirstInSession) {
    sendGTMEvent("whatsapp_repeat_click", {
      ...commonPayload,
      note: "Clic secundario en misma sesión - Deduplicado para proteger métricas de Google Ads",
    });
    return;
  }

  sendDebouncedGTMEvent(specificEvent, commonPayload);
  sendGTMEvent("whatsapp", commonPayload);
  sendGTMEvent("whatsapp_conversion", commonPayload);
  sendGTMEvent("generate_lead", {
    lead_type: `whatsapp_${department}`,
    ...commonPayload,
  });
  sendGTMEvent("contact", {
    method: "whatsapp",
    ...commonPayload,
  });
  sendGTMEvent("conversion", commonPayload);
}

/**
 * Eventos para llamadas telefónicas (tel:) con Deduplicación de Sesión (México)
 */
export function trackPhoneCallClick(
  department: "ventas" | "rentas",
  phone: string,
  context: string = "phone_link"
) {
  let isFirstInSession = true;
  if (typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
    if (sessionStorage.getItem(CALL_CONVERTED_KEY)) {
      isFirstInSession = false;
    } else {
      sessionStorage.setItem(CALL_CONVERTED_KEY, "true");
    }
  }

  const commonPayload = {
    conversion_type: "phone_call",
    department,
    phone,
    context,
    cta_location: context,
    is_unique_user_lead: isFirstInSession,
    value: 1.0,
    currency: "MXN",
    send_to: "AW-782994046/5S1_CN2dr4QbEP6UrvUC",
  };

  sendGTMEvent("call_click", {
    ...commonPayload,
    cta_location: context,
  });

  if (!isFirstInSession) {
    sendGTMEvent("call_repeat_click", {
      ...commonPayload,
      note: "Llamada repetida en misma sesión - Deduplicada",
    });
    return;
  }

  const specificEvent = `call_${department}_conversion`;

  sendDebouncedGTMEvent(specificEvent, commonPayload);
  sendGTMEvent("generate_lead", {
    lead_type: `call_${department}`,
    ...commonPayload,
  });
  sendGTMEvent("conversion", commonPayload);
}

/**
 * Evento para contacto por correo electrónico (mailto:) (México)
 */
export function trackEmailClick(email: string, context: string = "email_link") {
  sendDebouncedGTMEvent("email_contact_conversion", {
    conversion_type: "email",
    email,
    context,
  });

  sendGTMEvent("generate_lead", {
    lead_type: "email",
    email,
    context,
  });
}

/**
 * Evento para apertura y descarga de fichas técnicas (.pdf) (México)
 */
export function trackFichaTecnicaClick(pdfUrl: string, modelName?: string) {
  sendDebouncedGTMEvent("ficha_tecnica_download", {
    file_url: pdfUrl,
    file_name: pdfUrl.split("/").pop() || pdfUrl,
    model_name: modelName || "ficha_tecnica",
    interaction_type: "download",
  });

  sendGTMEvent("view_item", {
    content_type: "ficha_tecnica",
    item_id: modelName || pdfUrl,
  });
}

/**
 * Evento para envío de cotizaciones / formularios (México)
 */
export function triggerFormSubmitEvent(additionalData?: Record<string, any>) {
  if (typeof window !== "undefined") {
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
      event: "Envío de formulario EVENTO",
      ...additionalData,
    });
  }
}

export function trackQuoteFormSubmit(
  department: "ventas" | "rentas" = "ventas",
  context: string = "form_cotizacion",
  additionalData?: Record<string, any>
) {
  triggerFormSubmitEvent({
    department,
    context,
    ...additionalData,
  });

  sendGTMEvent("quote_submission", {
    department,
    context,
    ...additionalData,
  });

  sendGTMEvent("generate_lead", {
    lead_type: `quote_${department}`,
    department,
    context,
    ...additionalData,
  });
}

/**
 * =========================================================================
 * Capelton US (capelton.us) — Strictly PII-Free Conversion & Attribution Helpers
 * Zero personal data (no email, name, company, or phone) is ever sent to dataLayer.
 * =========================================================================
 */

const US_ATTRIBUTION_STORAGE_KEY = "capelton_us_attribution";

export interface UsAttributionParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
}

/**
 * Captures UTM parameters & GCLID from the current URL and persists them in sessionStorage
 * so multi-page navigation preserves campaign attribution up to conversion.
 */
export function captureUsAttributionParams(): UsAttributionParams {
  if (typeof window === "undefined") return {};

  let stored: UsAttributionParams = {};
  try {
    const raw = sessionStorage.getItem(US_ATTRIBUTION_STORAGE_KEY);
    if (raw) stored = JSON.parse(raw);
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const keys: (keyof UsAttributionParams)[] = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
  ];

  let updated = false;
  for (const key of keys) {
    const val = params.get(key);
    if (val && val.trim()) {
      stored[key] = val.trim().slice(0, 120);
      updated = true;
    }
  }

  if (updated) {
    try {
      sessionStorage.setItem(US_ATTRIBUTION_STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }

  return stored;
}

export function getUsAttributionParams(): UsAttributionParams {
  return captureUsAttributionParams();
}

export interface UsEmailRfqConversionPayload {
  model_selected: string;
  delivery_region: string;
  reference_id?: string;
  quote_id?: string;
}

export interface UsVideoMeetingConversionPayload {
  model_selected: string;
  delivery_region: string;
  reference_id?: string;
  booking_id?: string;
  meeting_date_ct?: string;
}

/**
 * Fires strictly PII-free conversion event when a US RFQ is confirmed via Email.
 */
export function trackUsRfqEmailSubmitted(payload: UsEmailRfqConversionPayload) {
  if (typeof window === "undefined") return;

  const dataLayer = ((window as any).dataLayer = (window as any).dataLayer || []);
  const attribution = getUsAttributionParams();
  const refId = payload.reference_id || payload.quote_id || "";

  const safePayload = {
    market: "US",
    channel: "email",
    model_selected: payload.model_selected,
    delivery_region: payload.delivery_region,
    reference_id: refId,
    quote_id: refId,
    ...attribution,
  };

  if (typeof (window as any).gtag === "function") {
    (window as any).gtag("event", "us_rfq_email_submitted", safePayload);
    (window as any).gtag("event", "generate_lead", {
      lead_type: "us_rfq_email",
      ...safePayload,
    });
  }

  dataLayer.push({
    event: "us_rfq_email_submitted",
    ...safePayload,
  });

  dataLayer.push({
    event: "generate_lead",
    lead_type: "us_rfq_email",
    ...safePayload,
  });
}

/**
 * Fires strictly PII-free conversion event ONLY when a US Video Meeting reservation is confirmed.
 */
export function trackUsVideoMeetingBooked(payload: UsVideoMeetingConversionPayload) {
  if (typeof window === "undefined") return;

  const dataLayer = ((window as any).dataLayer = (window as any).dataLayer || []);
  const attribution = getUsAttributionParams();
  const refId = payload.reference_id || payload.booking_id || "";

  const safePayload = {
    market: "US",
    channel: "video_meeting",
    model_selected: payload.model_selected,
    delivery_region: payload.delivery_region,
    reference_id: refId,
    booking_id: refId,
    meeting_date_ct: payload.meeting_date_ct || "",
    ...attribution,
  };

  if (typeof (window as any).gtag === "function") {
    (window as any).gtag("event", "us_video_meeting_booked", safePayload);
    (window as any).gtag("event", "generate_lead", {
      lead_type: "us_video_meeting",
      ...safePayload,
    });
  }

  dataLayer.push({
    event: "us_video_meeting_booked",
    ...safePayload,
  });

  dataLayer.push({
    event: "generate_lead",
    lead_type: "us_video_meeting",
    ...safePayload,
  });
}

/**
 * Tracks official US PDF spec sheet download (PII-free).
 */
export function trackUsPdfDownload(pdfUrl: string, modelTitle: string = "") {
  if (typeof window === "undefined") return;

  const dataLayer = ((window as any).dataLayer = (window as any).dataLayer || []);
  const attribution = getUsAttributionParams();

  dataLayer.push({
    event: "pdf_download",
    file_url: pdfUrl,
    file_name: pdfUrl.split("/").pop() || pdfUrl,
    model: modelTitle,
    market: "US",
    ...attribution,
  });
}
