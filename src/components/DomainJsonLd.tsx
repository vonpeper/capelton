"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const US_ROUTE_PREFIXES = [
  "/us",
  "/models",
  "/products",
  "/how-we-build",
  "/custom-builds",
  "/projects",
  "/about",
  "/contact",
  "/our-company",
  "/privacy",
  "/privacy-policy",
];

function isUsPathname(pathname: string | null): boolean {
  if (!pathname) return false;
  return US_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

const US_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://capelton.us/#website",
      url: "https://capelton.us",
      name: "Capelton US",
      description:
        "Heavy-duty 8×20 ft and 8×28 ft mobile offices, 8×8 ft portable booths, and custom modular workspaces serving Texas.",
      inLanguage: "en-US",
    },
    {
      "@type": "Organization",
      "@id": "https://capelton.us/#organization",
      name: "Capelton US",
      legalName: "CAPELTON LLC",
      url: "https://capelton.us",
      logo: "https://capelton.us/images/logo-capelton-nav.webp",
      image: "https://capelton.us/images/models/cm8m.webp",
      description:
        "Direct-from-factory mobile offices, portable booths, and modular workspaces by CAPELTON LLC, serving commercial operations in Texas.",
      email: "sales@capelton.us",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dallas",
        addressRegion: "TX",
        addressCountry: "US",
      },
      areaServed: {
        "@type": "State",
        name: "Texas",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          email: "sales@capelton.us",
          contactType: "sales",
          areaServed: "US-TX",
          availableLanguage: ["English", "en"],
        },
      ],
    },
  ],
};

const MX_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://capeltonmexico.com/#website",
      url: "https://capeltonmexico.com",
      name: "Capelton México",
      alternateName: [
        "Capelton",
        "Capelton de México",
        "Capelton de México S.A. de C.V.",
      ],
      description:
        "Fabricación, venta y renta de casetas, oficinas móviles y espacios modulares en México.",
      inLanguage: "es-MX",
    },
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": "https://capeltonmexico.com/#organization",
      name: "Capelton México",
      legalName: "Capelton de México S.A. de C.V.",
      url: "https://capeltonmexico.com",
      logo: "https://capeltonmexico.com/images/logo-capelton.png",
      image: "https://capeltonmexico.com/images/CM_10M_Vista_01_cropped.png",
      description:
        "Especialistas en ingeniería, diseño y manufactura de oficinas móviles, casetas, dormitorios y espacios modulares para la industria y construcción en México.",
      telephone: "+52-55-2964-0104",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Metepec",
        addressRegion: "Estado de México",
        addressCountry: "MX",
        postalCode: "52140",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "19.2564",
        longitude: "-99.6048",
      },
      priceRange: "$$$",
      areaServed: {
        "@type": "Country",
        name: "Mexico",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+52-55-2964-0104",
          contactType: "sales",
          areaServed: "MX",
          availableLanguage: ["Spanish", "es"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+52-55-7948-3632",
          contactType: "rentals",
          areaServed: "MX",
          availableLanguage: ["Spanish", "es"],
        },
      ],
      sameAs: [
        "https://www.facebook.com/capeltonmexico/",
        "https://www.instagram.com/capelton_co/",
      ],
    },
  ],
};

export default function DomainJsonLd() {
  const pathname = usePathname();
  const [isUsHost, setIsUsHost] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname.toLowerCase();
      if (host === "capelton.us" || host === "www.capelton.us" || host.endsWith(".capelton.us")) {
        setIsUsHost(true);
      }
    }
  }, []);

  const isUs = isUsPathname(pathname) || isUsHost;
  const schema = isUs ? US_JSON_LD : MX_JSON_LD;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
