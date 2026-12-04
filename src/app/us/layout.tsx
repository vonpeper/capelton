import type { Metadata } from "next";
import React from "react";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export const metadata: Metadata = {
  metadataBase: new URL("https://capelton.us"),
  title: {
    absolute: "Capelton US | Heavy-Duty Mobile Offices & Modular Workspaces for Texas",
    template: "%s | Capelton US",
  },
  description:
    "Heavy-duty 8×20 ft and 8×28 ft mobile offices, 8×8 ft portable booths, and custom modular workspaces by CAPELTON LLC. Serving commercial jobsites across Texas. Request a quote.",
  authors: [{ name: "Capelton US", url: "https://capelton.us" }],
  creator: "Capelton US",
  publisher: "CAPELTON LLC",
  keywords: [
    "mobile offices Texas",
    "8x20 mobile office",
    "8x28 mobile office",
    "8x8 portable booth",
    "modular offices",
    "commercial modular workspaces",
    "CAPELTON LLC",
    "Capelton US",
    "jobsite office trailer Texas",
  ],
  alternates: {
    canonical: "https://capelton.us",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://capelton.us",
    siteName: "Capelton US",
    title: "Capelton US | Mobile Offices & Portable Booths for Texas",
    description:
      "8×20 ft Mobile Offices, 8×28 ft Mobile Offices, and 8×8 ft Portable Booths by CAPELTON LLC. Serving commercial operations across Texas.",
    images: [
      {
        url: "https://capelton.us/images/models/cm8m.webp",
        width: 1200,
        height: 630,
        alt: "Capelton US - Heavy-Duty Mobile Offices and Modular Workspaces",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Capelton US | Mobile Offices & Modular Workspaces for Texas",
    description:
      "8×20 ft Mobile Offices, 8×28 ft Mobile Offices, and 8×8 ft Portable Booths by CAPELTON LLC.",
    images: ["https://capelton.us/images/models/cm8m.webp"],
  },
  appleWebApp: {
    capable: false,
    title: "Capelton US",
    statusBarStyle: "default",
  },
  other: {
    "mobile-web-app-capable": "no",
    "apple-mobile-web-app-capable": "no",
  },
};

export default function USLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GoogleTagUS />
      {children}
    </>
  );
}
