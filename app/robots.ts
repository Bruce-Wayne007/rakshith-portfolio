import type { MetadataRoute } from "next";
import { portfolioData } from "@/content/data";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = portfolioData.meta.siteUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
