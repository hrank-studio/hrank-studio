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
  return <section className="contact-band" id="contact"><div className="container contact-band-inner" data-reveal><div><p className="eyebrow">Bước tiếp theo</p><h2>Mình bắt đầu<br />từ đâu nhỉ?</h2><p>Chia sẻ điều bạn đang cần.<br />Cùng tìm một hướng đi phù hợp.</p></div><Link className="button button-gold" href="/lien-he">Trao đổi cùng HRank <Icon name="arrow" /></Link></div></section>;
}
export function Faq({ limit }: { limit?: number }) {
  return <section className="section container faq-section" id="faq"><div data-reveal><p className="eyebrow">Giải đáp trước khi bắt đầu</p><h2>Có thể bạn<br />đang muốn hỏi.</h2><p className="muted">Rõ thông tin để chọn đúng giải pháp.</p></div><div className="faq-list" data-reveal>{content.faqs.slice(0, limit).map((faq) => <details key={faq.question}><summary>{faq.question}<Icon name="plus" size={19} /></summary><p>{faq.answer}</p></details>)}</div></section>;
}
export function ServiceCards() {
  return <div className="service-grid">{pages.serviceDetails.map((service, index) => <article className={`service-card theme-${service.theme}`} key={service.slug} data-reveal data-delay={index * 55}>
    <Link href={`/dich-vu/${service.slug}`} className="service-image-link" tabIndex={-1} aria-hidden="true"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" /></Link>
    <div className="service-card-copy"><span className="service-kicker">{service.subtitle}</span><h3><Link href={`/dich-vu/${service.slug}`}>{service.title}</Link></h3><p>{service.shortTitle}</p><ArrowLink href={`/dich-vu/${service.slug}`}>Khám phá dịch vụ<span className="sr-only"> {service.title}</span></ArrowLink></div>
  </article>)}</div>;
}
export function Process({ compact = false }: { compact?: boolean }) {
  return <section id="process" className={`section container process-section ${compact ? "compact" : ""}`}><div className="section-heading" data-reveal><p className="eyebrow">Cách HRank làm việc</p><h2>Từng bước rõ ràng.<br />Cùng bạn đi xa.</h2><p>Không bắt đầu bằng một danh sách công cụ.<br />Bắt đầu bằng điều doanh nghiệp thực sự cần.</p></div><ol className="process-list">{content.steps.map((step, index) => <li key={step.number} data-reveal data-delay={index * 45}><span className="step-index" aria-hidden="true">{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div><Icon name="right" size={20} /></li>)}</ol></section>;
}
