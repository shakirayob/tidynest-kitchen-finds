import type { MetadataRoute } from "next";
import siteData from "@/data/products.json";
import guidesData from "@/data/guides.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kitchen.kinfinds.com";
  const now = new Date();

  const productUrls: MetadataRoute.Sitemap = siteData.products.map((p) => ({
    url: `${baseUrl}/products/${p.slug || p.asin}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const guideUrls: MetadataRoute.Sitemap = guidesData.guides.map((g) => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...guideUrls,
    ...productUrls,
  ];
}
