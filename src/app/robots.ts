import type { MetadataRoute } from "next";
import { siteConfig, absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: siteConfig.indexable
      ? ["*", "AdsBot-Google", "AdsBot-Google-Mobile"].map((userAgent) => ({ userAgent, allow: "/", disallow: ["/admin", "/api"] }))
      : [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }],
    ...(siteConfig.indexable ? { sitemap: absoluteUrl("/sitemap.xml") } : {}),
  };
}
