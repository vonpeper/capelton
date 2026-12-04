import React from "react";
import type { Metadata } from "next";
import CustomBuildsUS from "@/components/us/CustomBuildsUS";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export const metadata: Metadata = {
  title: "Custom Modular Builds | Capelton US - Tailored Mobile Workspaces",
  description:
    "Request custom modular workspace configurations engineered around your Texas jobsite workflow: custom interior layouts, workstation packages, electrical distribution, and restrooms.",
  alternates: {
    canonical: "https://capelton.us/custom-builds",
  },
  openGraph: {
    title: "Custom Modular Builds | Capelton US",
    description:
      "Tailored mobile offices and modular workspace layouts designed for commercial operations across Texas.",
    url: "https://capelton.us/custom-builds",
    siteName: "Capelton US",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://capelton.us/images/models/cm8m.webp",
        width: 1200,
        height: 630,
        alt: "Capelton US Custom Modular Builds",
      },
    ],
  },
};

export default function CustomBuildsPage() {
  return (
    <>
      <GoogleTagUS />
      <CustomBuildsUS />
    </>
  );
}
