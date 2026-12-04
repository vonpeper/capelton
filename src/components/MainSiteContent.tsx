"use client";

import React from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import AppleScrollytelling from "@/components/AppleScrollytelling";
import CategoryGrid from "@/components/CategoryGrid";
import ModelsCatalog from "@/components/ModelsCatalog";
import CustomProjectsBanner from "@/components/CustomProjectsBanner";
import ClientsAndDistributors from "@/components/ClientsAndDistributors";
import VentaRentaSection from "@/components/VentaRentaSection";
import { products, categories } from "@/lib/data";

const DuoSwitcher = dynamic(() => import("@/components/DuoSwitcher"), {
  ssr: false,
  loading: () => <div className="py-16 min-h-[480px] w-full" />,
});

const InstagramCommsConsole = dynamic(() => import("@/components/InstagramCommsConsole"), {
  ssr: false,
  loading: () => <div className="py-16 min-h-[420px] w-full" />,
});

export default function MainSiteContent() {
  return (
    <>
      {/* 1. Hero Principal */}
      <Hero />

      {/* 2. Cómo construimos nuestros espacios móviles */}
      <AppleScrollytelling />

      {/* 3. Comparador Dúo (Herramienta de decisión) */}
      <DuoSwitcher />

      {/* 4. Soluciones por Operación (Líneas de Espacios Móviles) */}
      <CategoryGrid />

      {/* 5. Catálogo Curado y Modelos */}
      <ModelsCatalog products={products} categories={categories} />

      {/* 6. Banner Full Width: Proyectos a la Medida (CTA Dinámico) */}
      <CustomProjectsBanner />

      {/* 7. Experiencia: Clientes, Proyectos y Alianzas */}
      <ClientsAndDistributors />

      {/* 7. Modalidades de Adquisición (Venta / Renta en MX, Venta Directa en USA) */}
      <VentaRentaSection />

      {/* 8. Videos e Historias de Proyectos (Capelton en Acción) */}
      <InstagramCommsConsole />
    </>
  );
}
