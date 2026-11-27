import type { Metadata } from "next";
import content from "@/data/studio.json";
import pages from "@/data/pages.json";
import { resolveSiteConfig } from "./site-config.mjs";

export const siteConfig = resolveSiteConfig();
export const absoluteUrl = (path: string) => path === "/" ? siteConfig.origin : new URL(path, `${siteConfig.origin}/`).href;
export const publicPaths = [
  ...Object.values(pages.pages).map((page) => page.path),
  ...pages.serviceDetails.map((service) => `/dich-vu/${service.slug}`),
];

export function pageMetadata(page: { title: string; description: string; path: string }): Metadata {
  const title = `${page.title} | ${content.brand.name}`;
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: absoluteUrl(page.path) },
    robots: siteConfig.indexable ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } } : { index: false, follow: true },
    openGraph: { type: "website", locale: "vi_VN", siteName: content.brand.name, title, description: page.description, url: absoluteUrl(page.path), images: [{ url: absoluteUrl("/images/brand/social-cover.jpg"), width: 1200, height: 630, alt: "HRank Studio - SEO Google Maps, Website và Nội dung AI" }] },
    twitter: { card: "summary_large_image", title, description: page.description, images: [{ url: absoluteUrl("/images/brand/social-cover.jpg"), alt: "HRank Studio - SEO Google Maps, Website và Nội dung AI" }] },
  };
}

export const organizationGraph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: content.brand.name, url: absoluteUrl("/"), logo: { "@type": "ImageObject", url: absoluteUrl("/images/brand/icon.webp"), width: 512, height: 512 }, telephone: `+84${content.brand.phoneHref.slice(1)}`, sameAs: [content.brand.zalo], description: "SEO Google Maps, website và nội dung AI cho doanh nghiệp địa phương." },
    { "@type": "WebSite", "@id": absoluteUrl("/#website"), name: content.brand.name, url: absoluteUrl("/"), inLanguage: "vi-VN", publisher: { "@id": absoluteUrl("/#organization") } },
  ],
};

export function pageGraph(path: string, title: string, description: string, crumbs: { label: string; href: string }[], service?: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": path === "/lien-he" ? "ContactPage" : path === "/ve-hrank" ? "AboutPage" : "WebPage", "@id": absoluteUrl(`${path}#webpage`), url: absoluteUrl(path), name: title, description, inLanguage: "vi-VN", isPartOf: { "@id": absoluteUrl("/#website") }, about: { "@id": absoluteUrl("/#organization") }, ...(crumbs.length > 1 ? { breadcrumb: { "@id": absoluteUrl(`${path}#breadcrumb`) } } : {}) },
      ...(crumbs.length > 1 ? [{ "@type": "BreadcrumbList", "@id": absoluteUrl(`${path}#breadcrumb`), itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.label, item: absoluteUrl(crumb.href) })) }] : []),
      ...(service ? [{ "@type": "Service", "@id": absoluteUrl(`${path}#service`), name: service, serviceType: service, url: absoluteUrl(path), description, provider: { "@id": absoluteUrl("/#organization") }, mainEntityOfPage: { "@id": absoluteUrl(`${path}#webpage`) } }] : []),
    ],
  };
}
