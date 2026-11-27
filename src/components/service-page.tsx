import Image from "next/image";
import Link from "next/link";
import pages from "@/data/pages.json";
import { ArrowLink, Breadcrumbs, ContactBand, PageSeo } from "@/components/page-parts";
import Icon from "@/components/icon";

export default function ServicePage({ service }: { service: typeof pages.serviceDetails[number] }) {
  const { slug } = service;
  const path = `/dich-vu/${slug}`;
  return <>
    <PageSeo path={path} title={service.title} description={service.seoDescription} parents={[{ label: "Dịch vụ", href: "/dich-vu" }]} service={service.title} />
    <section className={`service-hero theme-${service.theme}`}><Image className="hero-photo" src={service.image} alt="" fill sizes="100vw" preload /><div className="hero-shade" aria-hidden="true" /><div className="container service-hero-inner"><Breadcrumbs items={[{ label: "Dịch vụ", href: "/dich-vu" }, { label: service.title, href: path }]} /><div className="service-hero-copy" data-reveal><p className="eyebrow">{service.subtitle}</p><h1>{service.title}</h1><p className="service-hero-statement">{service.shortTitle}</p><p>{service.description}</p><Link className="button button-gold" href="/lien-he#brief">Trao đổi nhu cầu <Icon name="arrow" /></Link></div><span className="photo-credit">Ảnh minh họa</span></div></section>
    <section className="section container service-story"><div data-reveal><p className="eyebrow">Đúng vấn đề, đúng giải pháp</p><h2>{service.problem}</h2></div><div data-reveal><p className="lead">{service.story}</p><div className="audience-note"><span>Phù hợp với</span><p>{service.audience}</p></div></div></section>
    <section className="deliverable-band"><div className="section container deliverable-layout"><div className="sticky-heading" data-reveal><p className="eyebrow">Từ trao đổi đến triển khai</p><h2>Rõ từng<br />hạng mục.</h2><p className="muted">Phạm vi cuối cùng được xác nhận trong đề xuất dành cho doanh nghiệp của bạn.</p><ArrowLink href="/bang-gia">Đối chiếu với bảng giá</ArrowLink></div><ol className="deliverable-list">{service.deliverables.map((item, index) => <li key={item.title} data-reveal><span aria-hidden="true">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol></div></section>
    <section className="container section"><div className="service-note" data-reveal><Icon name="check" size={24} /><div><h2>Điều cần thống nhất trước</h2><p>{service.note}</p></div></div><div className="related-services"><h2>Những điểm chạm tiếp theo</h2>{pages.serviceDetails.filter((item) => item.slug !== slug).map((item) => <ArrowLink key={item.slug} href={`/dich-vu/${item.slug}`}>{item.title}</ArrowLink>)}</div></section>
    <ContactBand />
  </>;
}
