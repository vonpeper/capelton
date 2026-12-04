/**
 * Configuración centralizada de integraciones de Google para Capelton México:
 * - Google Search Console (verificación de propiedad)
 * - Google Tag Manager (GTM)
 * 
 * NOTA: Google Analytics 4 y Google Ads están configurados y gestionados
 * directamente dentro del contenedor de GTM (GTM-PLPC86J).
 */

export const GOOGLE_CONFIG = {
  // Google Search Console: Token de verificación de meta-etiqueta
  searchConsoleVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",

  // Google Tag Manager: Contenedor principal México
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-PLPC86J",

  // Google Tag Manager: Contenedor exclusivo Capelton US
  gtmIdUS: process.env.NEXT_PUBLIC_GTM_ID_US || "GTM-P8F3V27B",
} as const;
