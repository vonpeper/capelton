import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { US_MODELS, getUSModelBySlug, getRelatedUSModels, getUSModelSeoTitle } from "@/data/us-models";
import ModelDetailUS from "@/components/us/ModelDetailUS";
import GoogleTagUS from "@/components/us/GoogleTagUS";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return US_MODELS.map((m) => ({
    slug: m.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const model = getUSModelBySlug(slug);

  if (!model) {
    return {
      title: {
        absolute: "Product Not Found | Capelton US",
      },
    };
  }

  const seoTitle = getUSModelSeoTitle(slug);
  const areaSummary =
    model.usableAreaSqFt !== null
      ? `Usable Interior Area: ${model.usableAreaSqFt} sq. ft. (${model.exteriorFootprintSqFt} sq. ft. exterior footprint).`
      : "Currently in development — inquire about availability.";
  const desc = `${model.tagline} Dimensions: ${model.dimensionsImperial}. ${areaSummary} Factory-direct manufacturing and delivery across Texas by CAPELTON LLC.`;

  return {
    title: {
      absolute: seoTitle,
    },
    description: desc,
    authors: [{ name: "Capelton US", url: "https://capelton.us" }],
    creator: "Capelton US",
    publisher: "CAPELTON LLC",
    alternates: {
      canonical: `https://capelton.us/models/${slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: model.tagline,
      url: `https://capelton.us/models/${slug}`,
      siteName: "Capelton US",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: model.images[0] || "https://capelton.us/images/models/cm8m.webp",
          width: 1200,
          height: 630,
          alt: `${model.title} — Capelton US`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: model.tagline,
      images: [model.images[0] || "https://capelton.us/images/models/cm8m.webp"],
    },
  };
}

export default async function USDirectModelDetailPage({ params }: Props) {
  const { slug } = await params;
  const model = getUSModelBySlug(slug);

  if (!model) {
    notFound();
  }

  const related = getRelatedUSModels(slug, 3);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://capelton.us",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Product Catalog",
        item: "https://capelton.us/products",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: model.title,
        item: `https://capelton.us/models/${slug}`,
      },
    ],
  };

  return (
    <>
      <GoogleTagUS />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ModelDetailUS model={model} relatedModels={related} />
    </>
  );
}
