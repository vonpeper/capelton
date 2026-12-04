import React from "react";
import type { Metadata } from "next";
import ProductsUS from "@/components/us/ProductsUS";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export const metadata: Metadata = {
  title: "Product Catalog | Capelton US - Mobile Offices & Portable Booths",
  description:
    "Explore the CAPELTON LLC Product Catalog: 8×20 ft Mobile Office, 8×28 ft Mobile Office, 8×8 ft Portable Booth, Modular Restroom Unit (in development), and Custom Modular Builds for Texas.",
  alternates: {
    canonical: "https://capelton.us/products",
  },
  openGraph: {
    title: "Product Catalog | Capelton US Mobile Workspaces",
    description:
      "8×20 ft Mobile Offices, 8×28 ft Mobile Offices, 8×8 ft Portable Booths, and Custom Modular Builds for Texas jobsites.",
    url: "https://capelton.us/products",
    siteName: "Capelton US",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://capelton.us/images/models/cm8m.webp",
        width: 1200,
        height: 630,
        alt: "Capelton US Product Catalog",
      },
    ],
  },
};

export default function ProductsPage() {
  return (
    <>
      <GoogleTagUS />
      <ProductsUS />
    </>
  );
}
