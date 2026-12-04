import React from "react";
import type { Metadata } from "next";
import AboutUsUS from "@/components/us/AboutUsUS";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export const metadata: Metadata = {
  title: "About Us | Capelton US - Mobile Workspaces Built for Texas Operations",
  description:
    "Learn about CAPELTON LLC (Capelton US). Factory-direct mobile offices, portable booths, and custom modular workspaces serving commercial operations across Texas.",
  alternates: {
    canonical: "https://capelton.us/about",
  },
  openGraph: {
    title: "About Us | Capelton US - CAPELTON LLC",
    description:
      "Factory-direct mobile offices and portable booths engineered to published specifications for Texas commercial jobsites.",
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
  twitter: {
    card: "summary_large_image",
    title: "About Us | Capelton US",
    description:
      "Factory-direct commercial mobile offices and portable booths serving Texas.",
    images: ["https://capelton.us/images/models/cm8m.webp"],
  },
};

export default function AboutPage() {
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
      <AboutUsUS />
    </>
  );
}
