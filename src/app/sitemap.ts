import type { MetadataRoute } from "next";
import { publicPaths, absoluteUrl, siteConfig } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.indexable) return [];
  return publicPaths.map((path) => ({ url: absoluteUrl(path) }));
}
