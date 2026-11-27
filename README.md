# HRank Studio

Website tieng Viet nhieu trang, Next.js App Router, React, TypeScript va Tailwind CSS.
Noi dung public duoc prerender thanh HTML. Khong co Laravel, CMS, database hay API thu lead trong project nay.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the homepage in `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses `next/font` to self-host Be Vietnam Pro with Vietnamese subsets.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Brand Assets And SEO

<!-- Added 2026-11-15: Brand asset mapping and production URLs for social metadata. -->
Optimized copies of the supplied artwork live in `public/images/brand/`: horizontal logo for the header, vertical logo for the footer, icon for brand marks, and a 1200 x 630 social cover. Original uploads remain unchanged. App Router serves the favicon, 512px icon, and 180px Apple touch icon from `src/app/`.

Set `SITE_URL` to the full public origin in `.env.local` or your deployment environment before building, so Open Graph and Twitter image URLs use your real domain. If unset, metadata uses `VERCEL_PROJECT_PRODUCTION_URL` on Vercel and `http://localhost:3000` locally.

## Multi-Page Architecture

Routes:
- `/`: tong quan, tom tat dich vu va gia, quy trinh, FAQ.
- `/dich-vu`: tong hop va huong dan lua chon giai phap.
- `/dich-vu/seo-google-maps`: SEO Google Maps.
- `/dich-vu/thiet-ke-website`: website va landing page.
- `/dich-vu/ai-noi-dung`: AI va noi dung.
- `/bang-gia`: day du quyen loi, bang so sanh, dieu kien, FAQ.
- `/ve-hrank`: dinh huong va quy trinh lam viec.
- `/lien-he`: Zalo, dien thoai, cong cu tao loi nhan tren trinh duyet.

Content: `src/data/studio.json` giu brand, gia, quyen loi va FAQ hien co;
`src/data/pages.json` quan ly noi dung va metadata tung trang.
CSS dang su dung: `src/app/site.css`. `globals.css` la stylesheet cu, khong con duoc import.
Ba trang dich vu dung chung `src/components/service-page.tsx` nhung co route tinh rieng;
URL khong hop le tra HTTP 404, khong dung fallback streaming tra 200.

## SEO Deployment

Set these environment variables **before building** (replace example.com with the real domain):

```dotenv
SITE_URL=https://example.com
GOOGLE_SITE_VERIFICATION=your-google-meta-tag-content
# Set false for staging or a private deployment:
# INDEXING_ENABLED=false
```

`GOOGLE_SITE_VERIFICATION` nhan token trong thuoc tinh `content`, khong nhan toan bo HTML/script
hay ten file xac minh. Co the xac minh Search Console bang DNS thay the.

Indexing chi mo khi `NODE_ENV=production`, domain HTTPS khong phai local,
khong phai Vercel preview va `INDEXING_ENABLED` khong phai `false`.
Local/preview thiet lap `noindex, follow` va sitemap rong. Robots van cho phep crawl
trang public de bot doc duoc `noindex`; khong dung Disallow `/` de co gang deindex.
Production public co robots Allow `/`, Disallow `/admin`, `/api`, va sitemap 8 URL.
Khong dung robots.txt thay cho authentication. Project chua co admin/private routes;
header `X-Robots-Tag: noindex, nofollow` duoc du phong cho `/admin` va `/api`.

Moi trang co metadata rieng, canonical sach khong co query tracking, Open Graph,
Twitter Card, mot H1 va lien ket HTML noi bo. JSON-LD gom Organization/WebSite,
WebPage (hoac AboutPage/ContactPage), BreadcrumbList va Service cho trang dich vu.
Khong bia dia chi, danh gia, so lieu ket qua, nguoi sang lap hay gia Offer.
FAQ duoc render bang HTML details, khong hua hen FAQ rich results.
Khong tao lastmod theo moi lan request vi do khong phai ngay cap nhat noi dung that.

Sau khi deploy: kiem tra robots/sitemap/anh social-cover qua domain HTTPS,
xac minh Search Console, submit sitemap, URL Inspection va do Core Web Vitals thuc te.
SEO ky thuat khong bao dam Google crawl, index, rich result hoac thu hang.

References: [Google Search Essentials](https://developers.google.com/search/docs/essentials),
[Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization),
[Accessible view transitions](https://web.dev/learn/css/view-transitions-spas).

## Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
# Against the running local dev server:
npm run test:seo
```

`test:seo` checks all 8 routes: HTTP status, SSR, unique metadata, H1, canonical,
Open Graph, robots, JSON-LD, sitemap membership, favicon, sharing image and true 404.

An isolated production audit can use a reserved example domain without changing real environment files:

```bash
NEXT_BUILD_DIR=.next-audit SITE_URL=https://example.com GOOGLE_SITE_VERIFICATION=qa-verification-token npm run build
NEXT_BUILD_DIR=.next-audit SITE_URL=https://example.com GOOGLE_SITE_VERIFICATION=qa-verification-token npm run start -- --hostname 127.0.0.1 --port 3017
# In another terminal:
AUDIT_BASE_URL=http://127.0.0.1:3017 AUDIT_CANONICAL_ORIGIN=https://example.com AUDIT_EXPECT_INDEX=true AUDIT_VERIFICATION=qa-verification-token npm run test:seo
```

`NEXT_BUILD_DIR` separates audit output from the main build. Screenshots are local artifacts in `.qa/` (ignored).
The contact brief only generates/copies text locally; users still send it themselves through Zalo.
No fake submission success, personal data persistence, API request or analytics is added.
Animations progressively enhance visible server HTML using IntersectionObserver/Web Animations,
image hover, sticky reading hierarchy and supported browser view transitions.
Reduced motion cancels animations; no scroll hijacking or extra motion library is required.

## Validation - 2026-11-27

- Lint, TypeScript, default production build and isolated public-domain audit build passed.
- 7 site-configuration tests passed.
- HTTP/HTML SEO audit passed for local noindex and public production indexing modes.
- Playwright checked 8 routes at 375, 768, 1024 and 1440 pixels: 32 checks, no overflow,
  missing H1/canonical, broken anchors or page JavaScript errors; 16 screenshots saved in `.qa/`.
- All 8 pages remained readable with JavaScript disabled.
- Mobile modal navigation, focus containment, Escape/focus restoration, keyboard FAQ,
  reduced motion and browser-only contact brief checked successfully.
- Google verification tested with a QA token only. No actual Search Console ownership,
  Google index status, production social cache or field Core Web Vitals result is claimed.
