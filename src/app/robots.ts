import type { MetadataRoute } from "next";
import { siteUrls } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrls.base}/sitemap.xml`,
  };
}
