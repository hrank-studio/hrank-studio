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
        <p className="eyebrow" data-reveal>{pages.home.eyebrow}</p><h1 id="hero-title" data-reveal data-delay="40">{pages.home.title}</h1><p className="hero-statement" data-reveal data-delay="80">{pages.home.headline}</p><p className="hero-description" data-reveal data-delay="120">{pages.home.description}</p>
        <div className="hero-actions" data-reveal data-delay="160"><Link className="button button-gold" href="/dich-vu">{pages.home.cta}<Icon name="arrow" /></Link><Link className="hero-secondary" href="/lien-he">{pages.home.secondary}<Icon name="right" size={18} /></Link></div>
      </div>
      <svg className="hero-network" viewBox="0 0 480 440" fill="none" aria-hidden="true" focusable="false" data-motion>
        <g className="network-grid" stroke="currentColor" strokeWidth=".6"><path d="M40 100h400M40 180h400M40 260h400M40 340h400M80 60v320M160 60v320M240 60v320M320 60v320M400 60v320" /><circle cx="240" cy="220" r="166" /><circle cx="240" cy="220" r="112" /><path d="M240 36v16m0 336v16M56 220h16m336 0h16" /></g>
        <g className="network-wires" stroke="currentColor" strokeWidth="1"><path d="M110 110h64l66 110 130-64M240 220l50 116H130l-20-226M370 156v132l-80 48" /><path d="M110 110 66 220l64 116M370 156l42 64-42 68" strokeDasharray="3 7" /></g>
        <g className="network-signal" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path className="tech-trace" pathLength="1" d="M110 110h64l66 110 130-64" /><path className="tech-trace" pathLength="1" d="M240 220l50 116H130" /></g>
        <g className="network-hub" transform="translate(240 220)"><circle className="network-echo" r="54" stroke="currentColor" /><circle r="36" fill="currentColor" /><g className="network-core" strokeWidth="2" strokeLinejoin="round"><path d="m-13 9 13-22L13 9Z" /><circle cy="-13" r="4" /><circle cx="-13" cy="9" r="4" /><circle cx="13" cy="9" r="4" /></g></g>
        <g className="network-node" transform="translate(110 110)"><rect x="-25" y="-25" width="50" height="50" rx="13" /><path d="M0 14S-10 4-10-3a10 10 0 0 1 20 0C10 4 0 14 0 14Z" /><circle cy="-3" r="3" /><text y="48">GOOGLE MAPS</text></g>
        <g className="network-node" transform="translate(370 156)"><rect x="-25" y="-25" width="50" height="50" rx="13" /><rect x="-13" y="-10" width="26" height="20" rx="3" /><path d="M-13-3h26M-7-7h1m3 0h1M-6 3l-3 2 3 2m12-4 3 2-3 2" /><text y="48">WEBSITE</text></g>
        <g className="network-node" transform="translate(130 336)"><rect x="-25" y="-25" width="50" height="50" rx="13" /><path d="m0-14 4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM13-16v6m-3-3h6" /><text y="48">AI &amp; NỘI DUNG</text></g>
        <g className="network-points" fill="currentColor"><circle cx="174" cy="110" r="3" /><circle cx="290" cy="336" r="4" /><circle cx="370" cy="288" r="3" /><circle cx="66" cy="220" r="3" /></g>
      </svg>
      <div className="hero-footnote"><p>Nhà hàng · Khách sạn · Spa · Dịch vụ địa phương</p><a href="#services" aria-label="Xem các dịch vụ bên dưới"><Icon name="down" size={20} /></a></div></div>
    </section>
    <section className="section container" id="services"><div className="section-heading heading-split" data-reveal><div><p className="eyebrow">Giải pháp của HRank</p><h2 className="preserve-lines">{pages.home.intro}</h2></div><p>{pages.home.introDescription}</p></div><ServiceCards /></section>
    <section className="approach-band"><div className="container approach-inner"><p className="eyebrow" data-reveal>Ít hơn, nhưng đúng hơn.</p><h2 data-reveal data-motion>Không cần làm tất cả.<br />Bắt đầu từ điều <em className="motion-emphasis">cần nhất.<svg viewBox="0 0 240 16" fill="none" aria-hidden="true" focusable="false"><path className="tech-trace" pathLength="1" d="M3 10C60 2 151 2 237 7M41 14c55-5 108-5 155-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></em></h2><div className="approach-bottom" data-reveal><p>Một hồ sơ Maps rõ ràng. Một website dễ hiểu. Một nhịp nội dung đều đặn. Chọn đúng điểm bắt đầu để mỗi bước tiếp theo có ý nghĩa.</p><ArrowLink href="/ve-hrank">Tìm hiểu cách HRank làm việc</ArrowLink></div></div></section>
    <section id="pricing" className="section container home-pricing"><div data-reveal><p className="eyebrow">Rõ chi phí. Dễ lựa chọn.</p><h2>Gói dịch vụ<br />vừa với bạn.</h2><p className="muted">Tách riêng phí triển khai và phí duy trì.<br />Xem đầy đủ quyền lợi trước khi quyết định.</p><ArrowLink href="/bang-gia">So sánh các gói dịch vụ</ArrowLink></div><div className="price-preview" data-reveal>{content.plans.map((plan) => <Link href={`/bang-gia#${plan.id}`} className="price-preview-row" key={plan.id}><div><span>{plan.name}</span><p>{plan.subtitle}</p></div><strong>{new Intl.NumberFormat("vi-VN").format(plan.price)}<small>đ</small></strong><Icon name="arrow" size={20} /></Link>)}<p>Phí triển khai ban đầu. Phí duy trì và điều kiện xem tại bảng giá.</p></div></section>
    <Process compact />
    <Faq limit={3} />
    <ContactBand />
  </>;
}
