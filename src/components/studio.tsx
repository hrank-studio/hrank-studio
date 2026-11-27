import Image from "next/image";
import Link from "next/link";
import content from "@/data/studio.json";
import pages from "@/data/pages.json";
import Icon from "./icon";
import { ArrowLink, ContactBand, Faq, PageSeo, Process, ServiceCards } from "./page-parts";

export default function Studio() {
  return <>
    <PageSeo {...pages.pages.home} />
    <section id="overview" className="home-hero" aria-labelledby="hero-title">
      <Image className="hero-photo" src={content.media.hero.src} alt="" fill sizes="100vw" preload />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container home-hero-inner"><div className="home-hero-copy">
        <p className="eyebrow">{pages.home.eyebrow}</p><h1 id="hero-title">{pages.home.title}</h1><p className="hero-statement">{pages.home.headline}</p><p className="hero-description">{pages.home.description}</p>
        <div className="hero-actions"><Link className="button button-gold" href="/dich-vu">{pages.home.cta}<Icon name="arrow" /></Link><Link className="hero-secondary" href="/lien-he">{pages.home.secondary}<Icon name="right" size={18} /></Link></div>
      </div><div className="hero-footnote"><p>Nhà hàng · Khách sạn · Spa · Dịch vụ địa phương</p><a href="#services" aria-label="Xem các dịch vụ bên dưới"><Icon name="down" size={20} /></a><span>Ảnh minh họa</span></div></div>
    </section>
    <section className="section container" id="services"><div className="section-heading heading-split" data-reveal><div><p className="eyebrow">Giải pháp của HRank</p><h2 className="preserve-lines">{pages.home.intro}</h2></div><p>{pages.home.introDescription}</p></div><ServiceCards /></section>
    <section className="approach-band"><div className="container approach-inner"><p className="eyebrow" data-reveal>Ít hơn, nhưng đúng hơn.</p><h2 data-reveal>Không cần làm tất cả.<br />Bắt đầu từ điều <em>cần nhất.</em></h2><div className="approach-bottom" data-reveal><p>Một hồ sơ Maps rõ ràng. Một website dễ hiểu. Một nhịp nội dung đều đặn. Chọn đúng điểm bắt đầu để mỗi bước tiếp theo có ý nghĩa.</p><ArrowLink href="/ve-hrank">Tìm hiểu cách HRank làm việc</ArrowLink></div></div></section>
    <section id="pricing" className="section container home-pricing"><div data-reveal><p className="eyebrow">Rõ chi phí. Dễ lựa chọn.</p><h2>Gói dịch vụ<br />vừa với bạn.</h2><p className="muted">Tách riêng phí triển khai và phí duy trì.<br />Xem đầy đủ quyền lợi trước khi quyết định.</p><ArrowLink href="/bang-gia">So sánh các gói dịch vụ</ArrowLink></div><div className="price-preview" data-reveal>{content.plans.map((plan) => <Link href={`/bang-gia#${plan.id}`} className="price-preview-row" key={plan.id}><div><span>{plan.name}</span><p>{plan.subtitle}</p></div><strong>{new Intl.NumberFormat("vi-VN").format(plan.price)}<small>đ</small></strong><Icon name="arrow" size={20} /></Link>)}<p>Phí triển khai ban đầu. Phí duy trì và điều kiện xem tại bảng giá.</p></div></section>
    <Process compact />
    <Faq limit={3} />
    <ContactBand />
  </>;
}
