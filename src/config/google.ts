/**
 * Configuración centralizada de integraciones de Google para Capelton México:
 * - Google Search Console (verificación de propiedad)
 * - Google Tag Manager (GTM)
 * - Google Ads (identificador y etiquetas de conversión)
 * - Google Analytics 4 (GA4)
 */

export const GOOGLE_CONFIG = {
  // Google Search Console: Token de verificación de meta-etiqueta
  searchConsoleVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",

  // Google Tag Manager: Contenedor principal
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-PLPC86J",

  // Google Ads: ID de cuenta / conversión
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-5928991403",

  // Google Analytics 4: ID de medición (G-XXXXXXXXXX)
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",

  // Google Ads Conversion Labels (opcionales si se envían directamente)
  conversionLabels: {
    ventas: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_VENTAS || "",
    rentas: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_RENTAS || "",
  },
} as const;
