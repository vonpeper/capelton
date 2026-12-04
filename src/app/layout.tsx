import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import { GOOGLE_CONFIG } from "@/config/google";
import PwaUnregister from "@/components/PwaUnregister";
import DomainJsonLd from "@/components/DomainJsonLd";
import AppShell from "@/components/AppShell";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal"],
  variable: "--font-kanit",
  display: "swap",
  adjustFontFallback: true,
  preload: true,
});

const isNoIndex = process.env.NEXT_PUBLIC_NO_INDEX === "true";
const mxSiteUrl = "https://capeltonmexico.com";

export const metadata: Metadata = {
  metadataBase: new URL(mxSiteUrl),
  title: {
    default: isNoIndex
      ? "Capelton México [Revisión] | Casetas, Oficinas Móviles y Módulos"
      : "Capelton México | Casetas, Oficinas Móviles y Módulos Prefabricados",
    template: "%s | Capelton México",
  },
  description:
    "Fabricación, venta y renta de oficinas móviles, casetas, dormitorios y espacios modulares para la industria y construcción en México. Cotiza hoy.",
  keywords: [
    "casetas",
    "oficinas móviles",
    "casetas modulares",
    "dormitorios móviles",
    "casetas prefabricadas",
    "casetas móviles",
    "minibodegas de obra",
    "comedores industriales móviles",
    "sanitarios móviles",
    "espacios móviles",
    "Capelton México",
    "renta de casetas",
    "venta de oficinas móviles",
    "espacios modulares México",
  ],
  alternates: {
    canonical: mxSiteUrl,
  },
  authors: [{ name: "Capelton de México" }],
  creator: "Capelton de México",
  publisher: "Capelton de México",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: mxSiteUrl,
    siteName: "Capelton México",
    title: isNoIndex
      ? "Capelton México [Entorno de Revisión]"
      : "Capelton México | Casetas, Oficinas Móviles y Módulos Prefabricados",
    description:
      "Fabricación, venta y renta de oficinas móviles, casetas y espacios móviles de rápida implementación en todo México.",
    images: [
      {
        url: "https://capeltonmexico.com/images/og-capelton-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Capelton México - Fabricación y Venta de Oficinas Móviles y Casetas",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Capelton México | Casetas y Oficinas Móviles",
    description: "Fabricación, venta y renta de oficinas móviles y casetas en todo México.",
    images: ["https://capeltonmexico.com/images/og-capelton-hero.jpg"],
  },
  robots: isNoIndex
    ? {
        index: false,
        follow: false,
        nocache: true,
        googleBot: {
          index: false,
          follow: false,
          noimageindex: true,
          "max-video-preview": -1,
          "max-image-preview": "none",
          "max-snippet": -1,
        },
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/images/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: false,
    title: "Capelton México",
    statusBarStyle: "default",
  },
  other: {
    "mobile-web-app-capable": "no",
    "apple-mobile-web-app-capable": "no",
  },
  ...(GOOGLE_CONFIG.searchConsoleVerification
    ? {
        verification: {
          google: GOOGLE_CONFIG.searchConsoleVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var p = new URLSearchParams(window.location.search);
                var l = p.get('lang') || localStorage.getItem('capelton_lang');
                if (l === 'en' || l === 'es') {
                  document.documentElement.lang = l;
                }
              } catch(e) {}
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer = window.dataLayer || [];",
          }}
        />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && typeof Node === 'function' && Node.prototype) {
                const origRemove = Node.prototype.removeChild;
                Node.prototype.removeChild = function(child) {
                  if (child.parentNode !== this) {
                    return child;
                  }
                  return origRemove.apply(this, arguments);
                };
                const origInsert = Node.prototype.insertBefore;
                Node.prototype.insertBefore = function(newNode, refNode) {
                  if (refNode && refNode.parentNode !== this) {
                    return newNode;
                  }
                  return origInsert.apply(this, arguments);
                };
              }
            `,
          }}
        />

        {/* Explicit High Priority LCP Image Preload with Responsive Media Query */}
        <link
          rel="preload"
          as="image"
          href="/images/models/cm10m-mobile.webp"
          fetchPriority="high"
          type="image/webp"
          media="(max-width: 768px)"
        />
        <link
          rel="preload"
          as="image"
          href="/images/models/cm10m-720w.webp?v=2027"
          fetchPriority="high"
          type="image/webp"
          media="(min-width: 769px)"
        />
        {/* Desregistro inmediato de Service Workers para erradicar comportamiento PWA */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(typeof window!=="undefined"&&"serviceWorker"in navigator){navigator.serviceWorker.getRegistrations().then(function(r){for(var i=0;i<r.length;i++){r[i].unregister();}});}`,
          }}
        />
      </head>
      <body
        className={`min-h-screen bg-white text-[#1d1d1f] font-kanit antialiased selection:bg-capelton-green selection:text-white ${kanit.variable}`}
        suppressHydrationWarning
      >
        <DomainJsonLd />
        <PwaUnregister />
        <AppShell isNoIndex={isNoIndex}>{children}</AppShell>
      </body>
    </html>
  );
}
