import productsData from "@/data/products.json";
import categoriesData from "@/data/categories.json";
import { ProductModel, Category } from "./types";

export const products: ProductModel[] = productsData as ProductModel[];
export const categories: Category[] = categoriesData as Category[];

export function getProductBySlug(slug: string): ProductModel | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): ProductModel[] {
  return products.filter((p) => p.category === category);
}

export function getFlagshipProducts(): ProductModel[] {
  return products.filter((p) => p.isFlagship);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getRelatedProducts(slug: string, limit = 3): ProductModel[] {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  return products
    .filter((p) => p.slug !== slug && p.category === current.category)
    .slice(0, limit);
}

export const CONTACT_INFO = {
  ventas: {
    label: "Ventas",
    badge: "Compra de Unidades",
    phone: "55 2964 0104",
    phoneFormatted: "+52 55 2964 0104",
    phoneRaw: "5529640104",
    telHref: "tel:+525529640104",
    waLink: "https://wa.link/n81wvt",
    waNumber: "5215529640104",
    description: "Venta y fabricación de oficinas móviles, casetas y espacios modulares",
  },
  rentas: {
    label: "Rentas",
    badge: "Arrendamiento Flexible",
    phone: "55 7948 3632",
    phoneFormatted: "+52 55 7948 3632",
    phoneRaw: "5579483632",
    telHref: "tel:+525579483632",
    waLink: "https://wa.link/x5qgqf",
    waNumber: "5215579483632",
    description: "Renta de casetas y oficinas sujeta a disponibilidad y destino",
  },
} as const;

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/capeltonmexico/",
  instagram: "https://www.instagram.com/capelton_co/",
} as const;

export const COMMERCIAL_WHATSAPP_NUMBER = "525529640104";

export const COMMERCIAL_WHATSAPP_MESSAGES = {
  venta: "Hola, me interesa información sobre la VENTA de oficinas móviles CAPELTON.",
  renta: "Hola, me interesa información sobre la RENTA de oficinas móviles CAPELTON.",
} as const;

/**
 * Generates a direct commercial WhatsApp URL with the standardized Etapa 1 prefilled message.
 */
export function getCommercialWhatsAppUrl(
  mode: "venta" | "renta",
  language: "es" | "en" = "es"
): string {
  const message =
    language === "en"
      ? mode === "venta"
        ? "Hello, I would like information about PURCHASING CAPELTON mobile offices."
        : "Hello, I would like information about RENTING CAPELTON mobile offices."
      : COMMERCIAL_WHATSAPP_MESSAGES[mode];

  return `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppUrl(type: "ventas" | "rentas", customMessage?: string): string {
  const info = CONTACT_INFO[type];
  if (customMessage) {
    return `${info.waLink}?text=${encodeURIComponent(customMessage)}`;
  }
  return info.waLink;
}

export interface TechnicalSheetDetails {
  url: string | null;
  status: "available" | "pending_review" | "custom_only";
  buttonTextEs: string;
  buttonTextEn: string;
  badgeEs?: string;
  badgeEn?: string;
  discrepancyNoteEs?: string;
  discrepancyNoteEn?: string;
  variantSheets?: { labelEn: string; url: string }[];
}

export function getTechnicalSheetDetails(
  slug: string,
  lang: string,
  customSheetUrl?: string | null,
  customSheetUrlEn?: string | null
): TechnicalSheetDetails {
  const product = products.find((p) => p.slug === slug);
  const effectiveSheetUrl =
    customSheetUrl !== undefined
      ? customSheetUrl
      : (product?.technicalSheetUrl || null);
  const effectiveSheetUrlEn =
    customSheetUrlEn !== undefined
      ? customSheetUrlEn
      : ((product as any)?.technicalSheetUrlEn || null);

  // English mode (US offer)
  if (lang === "en") {
    if (slug === "cm6m") {
      return {
        url: effectiveSheetUrlEn || "/fichas-tecnicas/CM-6M.pdf",
        status: "available",
        buttonTextEs: "Consultar Ficha Técnica Oficial",
        buttonTextEn: "Consult Official Spec Sheet",
        badgeEs: "Ficha Técnica Oficial",
        badgeEn: "Official Spec Sheet Verified (6.00×2.50×3.38m)",
        variantSheets: [
          { labelEn: "Official Spec Sheet (CM-6M PDF)", url: "/fichas-tecnicas/CM-6M.pdf" },
          { labelEn: "8×20 ft Open Plan (4 Workstations)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Open.pdf" },
          { labelEn: "8×20 ft Private Office (2 Workstations)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Private.pdf" },
          { labelEn: "8×20 ft Private Office w/ Restroom", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Private-Restroom.pdf" },
        ],
      };
    }

    if (slug === "cm8m") {
      return {
        url: effectiveSheetUrlEn || "/fichas-tecnicas/CM-8M.pdf",
        status: "available",
        buttonTextEs: "Consultar Ficha Técnica Oficial",
        buttonTextEn: "Consult Official Spec Sheet",
        badgeEs: "Ficha Técnica Oficial",
        badgeEn: "Official Spec Sheet Verified (8.00×2.50×3.42m)",
        variantSheets: [
          { labelEn: "Official Spec Sheet (CM-8M PDF)", url: "/fichas-tecnicas/CM-8M.pdf" },
          { labelEn: "8×28 ft Open Plan (Executive)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Open.pdf" },
          { labelEn: "8×28 ft Private Office", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Private.pdf" },
          { labelEn: "8×28 ft Private Office w/ Restroom", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Private-Restroom.pdf" },
        ],
      };
    }

    if (slug === "cmv6m2") {
      return {
        url: effectiveSheetUrlEn || "/fichas-tecnicas/CMCV-6M2.pdf",
        status: "available",
        buttonTextEs: "Consultar Ficha Técnica Oficial",
        buttonTextEn: "Consult Official Spec Sheet",
        badgeEs: "Ficha Técnica Oficial",
        badgeEn: "Official Spec Sheet Verified (2.44×2.44×2.50m)",
        variantSheets: [
          { labelEn: "Official Spec Sheet (CMCV-6M2 PDF)", url: "/fichas-tecnicas/CMCV-6M2.pdf" },
          { labelEn: "8×8 ft Portable Guard Booth", url: "/fichas-tecnicas/CAP-US-Portable-Booth-8x8.pdf" },
        ],
      };
    }

    // If a custom US sheet or submittal URL has been explicitly assigned
    if (effectiveSheetUrlEn) {
      return {
        url: effectiveSheetUrlEn,
        status: "available",
        buttonTextEs: "Consultar Ficha Técnica Oficial",
        buttonTextEn: "Consult Official Submittal",
        badgeEs: "Ficha Técnica Oficial EE. UU.",
        badgeEn: "Official US Technical Submittal",
      };
    }

    return {
      url: null,
      status: "custom_only",
      buttonTextEs: "Disponible bajo solicitud",
      buttonTextEn: "Custom Submittal Available Upon Request",
      badgeEs: "Fabricación a la medida",
      badgeEn: "Custom Build Only for US",
      discrepancyNoteEn: "This configuration is manufactured on-demand. Contact engineering for customized architectural submittals.",
    };
  }

  // Spanish mode (Mexico)
  return {
    url: effectiveSheetUrl || null,
    status: effectiveSheetUrl ? "available" : "pending_review",
    buttonTextEs: effectiveSheetUrl ? "Consultar Ficha Técnica Oficial" : "Especificaciones en revisión técnica",
    buttonTextEn: effectiveSheetUrl ? "Consult Official Spec Sheet" : "Specs Under Engineering Review",
    badgeEs: effectiveSheetUrl ? "Ficha Técnica Oficial" : "Especificaciones en revisión",
    badgeEn: effectiveSheetUrl ? "Official Spec Sheet" : "Specs in Review",
    discrepancyNoteEs: effectiveSheetUrl ? undefined : "Las dimensiones, peso y aforo de esta unidad se encuentran en proceso de validación técnica por el departamento de ingeniería.",
    discrepancyNoteEn: effectiveSheetUrl ? undefined : "Dimensions, weight, and capacity specifications for this unit are currently undergoing technical validation by engineering.",
  };
}


