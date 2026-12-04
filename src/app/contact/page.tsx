import React from "react";
import type { Metadata } from "next";
import ContactUS from "@/components/us/ContactUS";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export const metadata: Metadata = {
  title: "Contact & Request a Quote | Capelton US - CAPELTON LLC",
  description:
    "Request a quote or schedule a Central Time (CT) video meeting with CAPELTON LLC for mobile offices, portable booths, and custom builds across Texas. Email: sales@capelton.us.",
  alternates: {
    canonical: "https://capelton.us/contact",
  },
  openGraph: {
    title: "Contact & Request a Quote | Capelton US",
    description:
      "Submit your RFQ via email (sales@capelton.us) or schedule a Central Time (CT) video meeting with CAPELTON LLC.",
    url: "https://capelton.us/contact",
    siteName: "Capelton US",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://capelton.us/images/models/cm8m.webp",
        width: 1200,
        height: 630,
        alt: "Capelton US Contact",
      },
    ],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact CAPELTON LLC",
    description: "Commercial RFQ desk and video consultation scheduling for Capelton US in Texas.",
    url: "https://capelton.us/contact",
    mainEntity: {
      "@type": "Organization",
      name: "Capelton US",
      legalName: "CAPELTON LLC",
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
      <ContactUS />
    </>
  );
}
