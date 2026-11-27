import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Be_Vietnam_Pro } from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import PageMotion from "@/components/page-motion";
import StructuredData from "@/components/structured-data";
import { organizationGraph, siteConfig } from "@/lib/seo";
import "./site.css";

const vietnam = Be_Vietnam_Pro({ variable: "--font-vietnam", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.origin), applicationName: "HRank Studio",
  title: { default: "HRank Studio", template: "%s | HRank Studio" },
  robots: { index: siteConfig.indexable, follow: true },
  verification: siteConfig.verification ? { google: siteConfig.verification } : undefined,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="vi" className={vietnam.variable}><body><SiteHeader /><main id="main" tabIndex={-1}>{children}</main><SiteFooter /><StructuredData data={organizationGraph} /><PageMotion /></body></html>;
}
