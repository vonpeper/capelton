"use client";

import React, { useState, useEffect } from "react";
import MainSiteContent from "@/components/MainSiteContent";
import GoogleTagMexico from "@/components/GoogleTagMexico";
import USLandingPage from "@/app/us/page";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export default function HomePage() {
  const [isUsSite, setIsUsSite] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname.toLowerCase();
      return host === "capelton.us" || host === "www.capelton.us" || host.includes("capelton.us");
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname.toLowerCase();
      if (host === "capelton.us" || host === "www.capelton.us" || host.includes("capelton.us")) {
        setIsUsSite(true);
        document.title = "Capelton US | Heavy-Duty Mobile Offices & Modular Workspaces";
      }
    }
  }, []);

  if (isUsSite) {
    return (
      <>
        <GoogleTagUS />
        <USLandingPage />
      </>
    );
  }

  return (
    <>
      <GoogleTagMexico />
      {/* Capelton México Homepage — Etapa 1 (Puntos 01, 09, 19 y 20 en MainSiteContent / MexicoShell) */}
      <MainSiteContent />
    </>
  );
}


