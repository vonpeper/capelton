import React from "react";
import type { Metadata } from "next";
import HowWeBuildUS from "@/components/us/HowWeBuildUS";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export const metadata: Metadata = {
  title: "How We Build | Capelton US - Technical Architecture & Specifications",
  description:
    "Review the published build architecture of Capelton mobile offices and portable booths: steel structural framing, 3\" pre-painted steel wall panels, SPC flooring, and US product specification sheets.",
  alternates: {
    canonical: "https://capelton.us/how-we-build",
  },
  openGraph: {
    title: "How We Build | Capelton US Technical Architecture",
    description:
      "Reinforced steel chassis, 3\" insulated steel wall panels, aluminum doors and windows, and turnkey interior finishes.",
    url: "https://capelton.us/how-we-build",
    siteName: "Capelton US",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://capelton.us/images/models/cm8m.webp",
        width: 1200,
        height: 630,
        alt: "Capelton US Build Architecture",
      },
    ],
  },
};

export default function HowWeBuildPage() {
  return (
    <>
      <GoogleTagUS />
      <HowWeBuildUS />
    </>
  );
}
