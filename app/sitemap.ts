import type { MetadataRoute } from "next";
import { portfolioData } from "@/content/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolioData.meta.siteUrl.replace(/\/$/, "");
  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
