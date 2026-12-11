"use client";

import React from "react";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import ModelsCatalog from "@/components/ModelsCatalog";
import ClientsSection from "@/components/ClientsSection";
import CustomProjectsBanner from "@/components/CustomProjectsBanner";
import DuoSwitcher from "@/components/DuoSwitcher";
import AppleScrollytelling from "@/components/AppleScrollytelling";
import ProjectsSection from "@/components/ProjectsSection";
import InstagramCommsConsole from "@/components/InstagramCommsConsole";
import VexonSection from "@/components/VexonSection";
import FaqSection from "@/components/FaqSection";
import VentaRentaSection from "@/components/VentaRentaSection";
import { products, categories } from "@/lib/data";

/**
 * Capelton México (capeltonmexico.com) — Orden estratégico Etapa 1 (Punto 20)
 * 1. Hero Section
 * 2. Catálogo de productos (#catalogo)
 * 3. Modelos destacados — Top 6 (#modelos)
 * 4. Nuestros clientes (#clientes)
 * 5. Custom Design (#custom-design)
 * 6. Comparador de unidades (#comparador)
 * 7. Fichas técnicas y fabricación (#como-fabricamos)
 * 8. Proyectos realizados (#proyectos)
 * 9. Videos (#videos)
 * 10. VEXON (#vexon)
 * 11. Preguntas frecuentes (#faq)
 * 12. Cierre comercial — Venta y renta (#venta-renta)
 * (13. Footer renderizado por MexicoShell)
 */
export default function MainSiteContent() {
  return (
    <>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Catálogo de productos (#catalogo) */}
      <CategoryGrid />

      {/* 3. Modelos destacados — Top 6 (#modelos) */}
      <ModelsCatalog products={products} categories={categories} />

      {/* 4. Nuestros clientes (#clientes) */}
      <ClientsSection />

      {/* 5. Custom Design (#custom-design) */}
      <CustomProjectsBanner />

      {/* 6. Comparador de unidades (#comparador) */}
      <DuoSwitcher />

      {/* 7. Fichas técnicas y fabricación (#como-fabricamos) */}
      <AppleScrollytelling />

      {/* 8. Proyectos realizados (#proyectos) */}
      <ProjectsSection />

      {/* 9. Videos (#videos) */}
      <InstagramCommsConsole />

      {/* 10. VEXON (#vexon) */}
      <VexonSection />

      {/* 11. Preguntas frecuentes (#faq) */}
      <FaqSection />

      {/* 12. Cierre comercial — Venta y renta (#venta-renta) */}
      <VentaRentaSection />
    </>
  );
}
