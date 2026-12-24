import type { MetadataRoute } from "next";
import { siteOrigin, siteRoutes } from "@/content/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteRoutes.map((route) => ({
    url: `${siteOrigin}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route.path === "/" ? 1 : 0.7,
  }));
}
