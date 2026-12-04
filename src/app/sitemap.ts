import { MetadataRoute } from "next";
import { products, categories } from "@/lib/data";
import { US_MODELS } from "@/data/us-models";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteDomain = process.env.NEXT_PUBLIC_SITE_DOMAIN || "capeltonmexico.com";
  const baseUrl = `https://${siteDomain}`;

  // Clean US-only canonical sitemap for capelton.us
  if (siteDomain === "capelton.us") {
    const now = new Date();
    const usCoreSubpages = [
      "products",
      "how-we-build",
      "custom-builds",
      "projects",
      "about",
      "contact",
      "privacy-policy",
    ];

    const usCoreRoutes: MetadataRoute.Sitemap = [
      {
        url: baseUrl,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 1.0,
      },
      ...usCoreSubpages.map((sub) => ({
        url: `${baseUrl}/${sub}`,
        lastModified: now,
        changeFrequency: (sub === "privacy-policy" ? "yearly" : "weekly") as "yearly" | "weekly",
        priority: sub === "privacy-policy" ? 0.5 : 0.85,
      })),
    ];

    const usCanonicalModelRoutes: MetadataRoute.Sitemap = US_MODELS.map((model) => ({
      url: `${baseUrl}/models/${model.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

    return [...usCoreRoutes, ...usCanonicalModelRoutes];
  }

  // Base routes (capeltonmexico.com)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/us`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/nosotros`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/aviso-de-privacidad`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terminos-y-condiciones`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  // US Subpages
  const usSubpages = [
    "products",
    "how-we-build",
    "custom-builds",
    "projects",
    "about",
    "contact",
    "our-company",
    "privacy",
    "privacy-policy",
  ];

  const usRoutes: MetadataRoute.Sitemap = usSubpages.flatMap((sub) => [
    {
      url: `${baseUrl}/${sub}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/us/${sub}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
  ]);

  // US Models routes
  const usModelRoutes: MetadataRoute.Sitemap = US_MODELS.flatMap((model) => [
    {
      url: `${baseUrl}/models/${model.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/us/models/${model.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
  ]);

  // Category routes (Mexico)
  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/categorias/${cat.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Product Model routes (Mexico)
  const modelRoutes: MetadataRoute.Sitemap = products.map((prod) => ({
    url: `${baseUrl}/modelos/${prod.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...usRoutes, ...usModelRoutes, ...categoryRoutes, ...modelRoutes];
}
