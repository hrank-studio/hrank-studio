import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import content from "@/data/studio.json";
import pages from "@/data/pages.json";
import { pageGraph } from "@/lib/seo";
import StructuredData from "./structured-data";
import Icon from "./icon";

export type Crumb = { label: string; href: string };
export function PageSeo({ path, title, description, parents = [], service }: { path: string; title: string; description: string; parents?: Crumb[]; service?: string }) {
  return <StructuredData data={pageGraph(path, title, description, [{ label: "Trang chủ", href: "/" }, ...parents, ...(path !== "/" ? [{ label: title, href: path }] : [])], service)} />;
}
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return <nav aria-label="Breadcrumb" className="breadcrumbs"><ol><li><Link href="/">Trang chủ</Link></li>{items.map((item, index) => <li key={item.href}><span aria-hidden="true">/</span>{index === items.length - 1 ? <span aria-current="page">{item.label}</span> : <Link href={item.href}>{item.label}</Link>}</li>)}</ol></nav>;
}
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <Link className={`text-link ${className}`} href={href}>{children}<Icon name="arrow" size={19} /></Link>;
}
export function ContactBand() {
  return <section className="contact-band" id="contact"><SectionSignal variant="contour" /><div className="container contact-band-inner" data-reveal><div><p className="eyebrow">Bước tiếp theo</p><h2>Mình bắt đầu<br />từ đâu nhỉ?</h2><p>Chia sẻ điều bạn đang cần.<br />Cùng tìm một hướng đi phù hợp.</p></div><Link className="button button-gold" href="/lien-he">Trao đổi cùng HRank <Icon name="arrow" /></Link></div></section>;
}
export function Faq({ limit }: { limit?: number }) {
  return <section className="section container faq-section" id="faq"><div data-reveal><p className="eyebrow">Giải đáp trước khi bắt đầu</p><h2>Có thể bạn<br />đang muốn hỏi.</h2><p className="muted">Rõ thông tin để chọn đúng giải pháp.</p></div><div className="faq-list" data-reveal>{content.faqs.slice(0, limit).map((faq) => <details key={faq.question}><summary>{faq.question}<Icon name="plus" size={19} /></summary><p>{faq.answer}</p></details>)}</div></section>;
}
export function ServiceCards() {
  return <div className="service-grid">{pages.serviceDetails.map((service, index) => <article className={`service-card theme-${service.theme}`} key={service.slug} data-reveal data-delay={index * 55}>
    <span className="service-card-index" aria-hidden="true">0{index + 1}</span><Link href={`/dich-vu/${service.slug}`} className="service-image-link" tabIndex={-1} aria-hidden="true"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" /></Link>
    <div className="service-card-copy"><span className="service-kicker">{service.subtitle}</span><h3><Link href={`/dich-vu/${service.slug}`}>{service.title}</Link></h3><p>{service.shortTitle}</p><ArrowLink href={`/dich-vu/${service.slug}`}>Khám phá dịch vụ<span className="sr-only"> {service.title}</span></ArrowLink></div>
  </article>)}</div>;
}
export function Process({ compact = false }: { compact?: boolean }) {
  return <section id="process" className={`section container process-section ${compact ? "compact" : ""}`}><div className="section-heading" data-reveal><p className="eyebrow">Cách HRank làm việc</p><h2>Từng bước rõ ràng.<br />Cùng bạn đi xa.</h2><p>Không bắt đầu bằng một danh sách công cụ.<br />Bắt đầu bằng điều doanh nghiệp thực sự cần.</p></div><ol className="process-list">{content.steps.map((step, index) => <li key={step.number} data-reveal data-motion data-delay={index * 45}><svg className="process-connector" viewBox="0 0 20 100" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false"><path d="M10 0v100" stroke="currentColor" opacity=".2" /><path className="tech-trace" pathLength="1" d="M10 0v100" stroke="currentColor" /><circle cx="10" cy="12" r="3" fill="currentColor" /></svg><span className="step-index" aria-hidden="true">{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div><Icon name="right" size={20} /></li>)}</ol></section>;
}

export function SectionSignal({ variant = "orbit" }: { variant?: "orbit" | "circuit" | "contour" }) {
  const routes = {
    orbit: "M80 220C100 40 490 35 540 200S240 375 200 240 430 40 500 120",
    circuit: "M50 270h100l60-60h120l60-60h180M120 80h140l70 70v130h180M210 210V100h-60",
    contour: "M30 300C150 290 130 90 270 110S390 310 590 160M30 260C120 240 160 50 280 75S420 260 610 120M30 340C170 340 120 130 260 145S390 360 570 200",
  };
  return <svg className={`section-signal signal-${variant}`} viewBox="0 0 640 400" fill="none" aria-hidden="true" focusable="false" data-motion>
    <circle className="signal-halo" cx="360" cy="200" r="110" fill="currentColor" />
    <g className="signal-platform" stroke="currentColor" strokeWidth="1"><path d="m145 225 210-95 210 95-210 95Z" /><path d="m145 195 210-95 210 95-210 95Z" /><path d="m145 165 210-95 210 95-210 95Z" /><path d="M145 165v60m210 35v60m210-155v60" strokeDasharray="3 5" /></g>
    <g className="signal-orbits" stroke="currentColor" strokeWidth=".8"><ellipse cx="360" cy="200" rx="210" ry="105" transform="rotate(-25 360 200)" /><ellipse cx="360" cy="200" rx="150" ry="150" /><path d="M100 200h490M360 30v340" strokeDasharray="2 9" /></g>
    <path className="signal-route" d={routes[variant]} stroke="currentColor" strokeWidth="1.3" />
    <path className="tech-trace signal-route-active" pathLength="1" d={routes[variant]} stroke="currentColor" strokeWidth="1.8" />
    <g className="signal-markers" stroke="currentColor"><circle cx="360" cy="200" r="28" /><circle cx="360" cy="200" r="6" fill="currentColor" /><rect x="140" y="70" width="20" height="20" rx="5" /><path d="M360 153v12m0 70v12m-47-47h12m70 0h12M500 270v20m-10-10h20" /><circle cx="540" cy="150" r="4" fill="currentColor" /><circle cx="210" cy="210" r="4" fill="currentColor" /></g>
  </svg>;
}
