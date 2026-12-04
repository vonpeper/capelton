import React from "react";
import type { Metadata } from "next";
import OurCompanyUS from "@/components/us/OurCompanyUS";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export const metadata: Metadata = {
  title: "Our Company | Capelton US - CAPELTON LLC",
  description:
    "Learn about CAPELTON LLC (Capelton US). Factory-direct mobile offices, portable booths, and custom modular workspaces serving commercial operations across Texas.",
  alternates: {
    canonical: "https://capelton.us/about",
  },
  openGraph: {
    title: "Our Company | Capelton US - CAPELTON LLC",
    description:
      "Factory-direct mobile offices and portable booths built to published technical specifications for Texas commercial jobsites.",
    url: "https://capelton.us/about",
    siteName: "Capelton US",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://capelton.us/images/models/cm8m.webp",
        width: 1200,
        height: 630,
        alt: "Capelton US Mobile Workspaces",
      },
    ],
  },
};

export default function OurCompanyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About CAPELTON LLC",
    description:
      "Factory-direct provider of 8×20 ft Mobile Offices, 8×28 ft Mobile Offices, and 8×8 ft Portable Booths serving Texas.",
    publisher: {
      "@type": "Organization",
      name: "Capelton US",
      legalName: "CAPELTON LLC",
      url: "https://capelton.us",
      email: "sales@capelton.us",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dallas",
        addressRegion: "TX",
        addressCountry: "US",
      },
    },
  };

  return (
    <>
      <GoogleTagUS />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <OurCompanyUS />
    </>
  );
}
