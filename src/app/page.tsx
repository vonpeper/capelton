"use client";

import React, { useState, useEffect } from "react";
import PrelaunchLanding from "@/components/PrelaunchLanding";
import MainSiteContent from "@/components/MainSiteContent";
import { SITE_CONFIG } from "@/config/site";

export default function HomePage() {
  const [isClientPreview, setIsClientPreview] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname;
      if (host.includes("prev.") || host === "localhost" || host === "127.0.0.1") {
        setIsClientPreview(true);
      }
    }
  }, []);

  // En prev.capeltonmexico.com o entornos locales siempre se muestra el sitio completo de revisión
  if (isClientPreview) {
    return <MainSiteContent />;
  }

  if (SITE_CONFIG.prelaunchMode && SITE_CONFIG.domain !== "prev.capeltonmexico.com") {
    return <PrelaunchLanding />;
  }

  return <MainSiteContent />;
}

