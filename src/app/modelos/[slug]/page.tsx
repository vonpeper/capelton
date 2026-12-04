import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/lib/data";
import ModelDetailContent from "@/components/ModelDetailContent";
import GoogleTagMexico from "@/components/GoogleTagMexico";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: {
        absolute: "Modelo no encontrado | CAPELTON",
      },
    };
  }

  const isReview = !product.technicalSheetUrl;
  const desc = isReview
    ? `${product.tagline} Especificaciones y ficha técnica en revisión con ingeniería.`
    : `${product.tagline} Dimensiones: ${product.dimensions}. Capacidad: ${product.peopleCapacity}. Venta y renta con envíos a todo México.`;

  const descriptiveName = product.title.split("|")[0].trim();
  const pageTitle = `${descriptiveName} | ${product.modelCode} | CAPELTON`;
  const canonicalUrl = `https://capeltonmexico.com/modelos/${slug}`;
  const imageUrl = product.images[0]?.startsWith("http")
    ? product.images[0]
    : `https://capeltonmexico.com${product.images[0] || "/images/logo-capelton.png"}`;

  return {
    title: {
      absolute: pageTitle,
    },
    description: desc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: isReview ? `${product.tagline} Especificaciones en revisión con ingeniería.` : product.tagline,
      url: canonicalUrl,
      siteName: "Capelton México",
      locale: "es_MX",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${pageTitle} - Capelton México`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: isReview ? `${product.tagline} Especificaciones en revisión con ingeniería.` : product.tagline,
      images: [imageUrl],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(slug, 3);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Capelton ${product.modelCode}`,
    image: product.images,
    description: product.tagline,
    brand: {
      "@type": "Brand",
      name: "Capelton de México",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "MXN",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Capelton de México",
      },
    },
  };

  return (
    <>
      <GoogleTagMexico />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ModelDetailContent product={product} related={related} />
    </>
  );
}
