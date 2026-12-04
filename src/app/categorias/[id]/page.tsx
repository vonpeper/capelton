import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, getProductsByCategory } from "@/lib/data";
import CategoryDetailContent from "@/components/CategoryDetailContent";
import GoogleTagMexico from "@/components/GoogleTagMexico";

interface Props {
  params: Promise<{ id: string }>;
}

const CATEGORY_ALIASES: Record<string, string> = {
  almacenes: "contenedores",
  bodegas: "contenedores",
  "minibodegas-moviles": "contenedores",
  "oficinas-moviles": "oficinas",
  "casetas-moviles": "casetas",
  "dormitorios-moviles": "dormitorios",
  "sanitarios-moviles": "sanitarios",
  "comedores-moviles": "comedores",
  "consultorios-moviles": "consultorios",
};

function resolveCategory(param: string) {
  const normalized = (param || "").toLowerCase().trim();
  const alias = CATEGORY_ALIASES[normalized] || normalized;
  return categories.find((c) => c.id.toLowerCase() === alias || (c.slug && c.slug.toLowerCase() === alias));
}

export async function generateStaticParams() {
  const ids = new Set<string>();
  categories.forEach((c) => {
    ids.add(c.id);
    if (c.slug) ids.add(c.slug);
  });
  Object.keys(CATEGORY_ALIASES).forEach((alias) => ids.add(alias));
  return Array.from(ids).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const category = resolveCategory(id);

  if (!category) {
    return {
      title: "Categoría no encontrada | Capelton México",
    };
  }

  return {
    title: `${category.name} | Catálogo Capelton México`,
    description: `${category.tagline} Venta y renta de ${category.name.toLowerCase()} con entrega y montaje inmediato en todo México.`,
    alternates: {
      canonical: `https://capeltonmexico.com/categorias/${category.id}`,
    },
    openGraph: {
      title: `${category.name} | Capelton México`,
      description: category.tagline,
      url: `https://capeltonmexico.com/categorias/${category.id}`,
      siteName: "Capelton México",
      locale: "es_MX",
      type: "website",
      images: [
        {
          url: "https://capeltonmexico.com/images/og-capelton-hero.jpg",
          width: 1200,
          height: 630,
          alt: `${category.name} - Capelton México`,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} | Capelton México`,
      description: category.tagline,
      images: ["https://capeltonmexico.com/images/og-capelton-hero.jpg"],
    },
  };
}

export default async function CategoryDetailPage({ params }: Props) {
  const { id } = await params;
  const category = resolveCategory(id);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.id);

  return (
    <>
      <GoogleTagMexico />
      <React.Suspense fallback={<div className="min-h-screen bg-white" />}>
        <CategoryDetailContent
          category={category}
          categoryProducts={categoryProducts}
        />
      </React.Suspense>
    </>
  );
}
