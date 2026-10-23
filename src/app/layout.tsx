import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { LanguageProvider } from "@/context/LanguageContext";
import { CMSProvider } from "@/context/CMSContext";
import { PdfViewerProvider } from "@/context/PdfViewerContext";
import { GOOGLE_CONFIG } from "@/config/google";

const isNoIndex = process.env.NEXT_PUBLIC_NO_INDEX === "true";
const siteDomain = process.env.NEXT_PUBLIC_SITE_DOMAIN || "capeltonmexico.com";
const siteUrl = `https://${siteDomain}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
    canonical: siteUrl,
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
    url: siteUrl,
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
  manifest: "/site.webmanifest",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://capeltonmexico.com/#website",
        "url": "https://capeltonmexico.com",
        "name": "Capelton México",
        "alternateName": [
          "Capelton",
          "Capelton de México",
          "Capelton de México S.A. de C.V."
        ],
        "description": "Fabricación, venta y renta de casetas, oficinas móviles y espacios modulares en México.",
        "inLanguage": "es-MX"
      },
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://capeltonmexico.com/#organization",
        "name": "Capelton México",
        "legalName": "Capelton de México S.A. de C.V.",
        "url": "https://capeltonmexico.com",
        "logo": "https://capeltonmexico.com/images/logo-capelton.png",
        "image": "https://capeltonmexico.com/images/CM_10M_Vista_01_cropped.png",
        "description": "Especialistas en ingeniería, diseño y manufactura de oficinas móviles, casetas, dormitorios y espacios modulares para la industria y construcción en México.",
        "telephone": "+52-55-2964-0104",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Metepec",
          "addressRegion": "Estado de México",
          "addressCountry": "MX",
          "postalCode": "52140"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "19.2564",
          "longitude": "-99.6048"
        },
        "priceRange": "$$$",
        "areaServed": {
          "@type": "Country",
          "name": "Mexico"
        },
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+52-55-2964-0104",
            "contactType": "sales",
            "areaServed": "MX",
            "availableLanguage": ["Spanish", "es"]
          },
          {
            "@type": "ContactPoint",
            "telephone": "+52-55-7948-3632",
            "contactType": "rentals",
            "areaServed": "MX",
            "availableLanguage": ["Spanish", "es"]
          }
        ],
        "sameAs": [
          "https://www.facebook.com/capeltonmexico/",
          "https://www.instagram.com/capeltonmexico"
        ]
      }
    ]
  };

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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kanit:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Google Tag Manager */}
        {GOOGLE_CONFIG.gtmId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${GOOGLE_CONFIG.gtmId}');
              `,
            }}
          />
        )}

        {/* Google Analytics 4 y Google Ads (gtag.js) */}
        {(GOOGLE_CONFIG.googleAdsId || GOOGLE_CONFIG.gaMeasurementId) && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${
                GOOGLE_CONFIG.gaMeasurementId || GOOGLE_CONFIG.googleAdsId
              }`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  ${
                    GOOGLE_CONFIG.googleAdsId
                      ? `gtag('config', '${GOOGLE_CONFIG.googleAdsId}');`
                      : ""
                  }
                  ${
                    GOOGLE_CONFIG.gaMeasurementId
                      ? `gtag('config', '${GOOGLE_CONFIG.gaMeasurementId}', { send_page_view: true });`
                      : ""
                  }
                `,
              }}
            />
          </>
        )}
      </head>
      <body
        className="min-h-screen bg-white text-[#1d1d1f] font-kanit antialiased selection:bg-capelton-green selection:text-white"
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        {GOOGLE_CONFIG.gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GOOGLE_CONFIG.gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}

        <CMSProvider>
          <LanguageProvider>
            <PdfViewerProvider>
              <AnalyticsTracker />
              <Navbar />
              <main className="relative flex flex-col min-h-screen overflow-x-clip w-full max-w-full">{children}</main>
              <Footer />
              <WhatsAppBubble />
              {isNoIndex && (
                <div className="fixed bottom-4 left-4 z-50 bg-black/90 text-white text-xs px-3.5 py-2 rounded-full shadow-2xl border border-white/20 backdrop-blur-md flex items-center gap-2.5 pointer-events-auto select-none">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00E575] animate-pulse" />
                  <span className="font-semibold tracking-wide">prev.capeltonmexico.com</span>
                  <span className="text-white/40">|</span>
                  <span className="text-[#00E575] font-medium">Entorno de Revisión y Anotaciones (No Indexado)</span>
                </div>
              )}
            </PdfViewerProvider>
          </LanguageProvider>
        </CMSProvider>
      </body>
    </html>
  );
}
