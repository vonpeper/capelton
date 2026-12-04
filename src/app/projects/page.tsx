import React from "react";
import type { Metadata } from "next";
import ProjectsUS from "@/components/us/ProjectsUS";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export const metadata: Metadata = {
  title: "Reference Projects | Capelton US - Manufacturing Portfolio",
  description:
    "Explore Capelton's manufacturing track record of commercial mobile offices and portable booths deployed in Mexico, bringing factory-built quality to Texas through CAPELTON LLC.",
  alternates: {
    canonical: "https://capelton.us/projects",
  },
  openGraph: {
    title: "Reference Projects & Manufacturing Portfolio | Capelton US",
    description:
      "Commercial mobile offices and modular field deployments manufactured and delivered in Mexico by Capelton.",
    url: "https://capelton.us/projects",
    siteName: "Capelton US",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://capelton.us/images/proyectos/MICHELIN.webp",
        width: 1200,
        height: 630,
        alt: "Capelton Reference Projects",
      },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <GoogleTagUS />
      <ProjectsUS />
    </>
  );
}
