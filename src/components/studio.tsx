import Image from "next/image";
import Link from "next/link";
import content from "@/data/studio.json";
import pages from "@/data/pages.json";
import Icon from "./icon";
import { ArrowLink, ContactBand, Faq, PageSeo, Process, ServiceCards, SectionSignal } from "./page-parts";

export default function Studio() {
  return <>
    <PageSeo {...pages.pages.home} />
    <section id="overview" className="home-hero" aria-labelledby="hero-title">
      <Image className="hero-photo" src={content.media.hero.src} alt="" fill sizes="100vw" preload />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container home-hero-inner"><div className="home-hero-copy">
        <p className="eyebrow" data-reveal>{pages.home.eyebrow}</p><h1 id="hero-title" data-reveal data-delay="40">{pages.home.title}</h1><p className="hero-statement" data-reveal data-delay="80">{pages.home.headline.split("\n").map((line) => <span key={line}>{line}</span>)}</p><p className="hero-description" data-reveal data-delay="120">{pages.home.description}</p>
        <div className="hero-actions" data-reveal data-delay="160"><Link className="button button-gold" href="/dich-vu">{pages.home.cta}<Icon name="arrow" /></Link><Link className="hero-secondary" href="/lien-he">{pages.home.secondary}<Icon name="right" size={18} /></Link></div>
      </div>
      <svg className="hero-network" viewBox="0 0 600 560" fill="none" aria-hidden="true" focusable="false" data-motion>
        <defs>
          <radialGradient id="hero-sphere" cx=".3" cy=".2" r=".85"><stop stopColor="#6c9372" /><stop offset=".4" stopColor="#244c3e" /><stop offset="1" stopColor="#0c211b" /></radialGradient>
          <linearGradient id="hero-orbit" x1="80" y1="100" x2="520" y2="440" gradientUnits="userSpaceOnUse"><stop stopColor="#ffdf8d" /><stop offset=".5" stopColor="#e6b63f" /><stop offset="1" stopColor="#81b6a1" /></linearGradient>
          <radialGradient id="hero-aura"><stop stopColor="#c9ae55" stopOpacity=".3" /><stop offset="1" stopColor="#c9ae55" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="300" cy="280" r="270" fill="url(#hero-aura)" />
        <g className="network-grid" stroke="currentColor"><circle cx="300" cy="280" r="235" strokeDasharray="1 12" /><path d="M300 28v30m0 444v30M48 280h30m444 0h30" /><circle cx="300" cy="280" r="198" /></g>
        <ellipse cx="300" cy="280" rx="265" ry="104" transform="rotate(-30 300 280)" stroke="url(#hero-orbit)" strokeOpacity=".4" />
        <circle cx="300" cy="280" r="148" fill="url(#hero-sphere)" stroke="url(#hero-orbit)" strokeWidth="1.5" />
        <g className="network-globe" stroke="url(#hero-orbit)" strokeWidth=".75"><ellipse cx="300" cy="280" rx="72" ry="148" /><ellipse cx="300" cy="280" rx="118" ry="148" /><ellipse cx="300" cy="280" rx="148" ry="54" /><ellipse cx="300" cy="280" rx="148" ry="106" /><path d="M152 280h296M300 132v296" /></g>
        <ellipse className="network-orbit" cx="300" cy="280" rx="265" ry="104" transform="rotate(-30 300 280)" stroke="url(#hero-orbit)" strokeWidth="2.5" strokeDasharray="210 1000" />
        <g className="network-hub"><circle cx="300" cy="280" r="61" fill="#112e25" stroke="#e6b63f" strokeOpacity=".6" /><image href="/images/brand/icon.webp" x="254" y="234" width="92" height="92" /></g>
        <g className="network-signal" stroke="url(#hero-orbit)" strokeWidth="1.5"><path className="tech-trace" pathLength="1" d="M130 140h58l65 65M435 185l-65 60M185 420h50l40-58" /></g>
        <g className="network-node" transform="translate(28 94)"><rect width="188" height="84" rx="16" /><circle cx="35" cy="42" r="20" /><path d="M35 54s-9-9-9-15a9 9 0 0 1 18 0c0 6-9 15-9 15Z" /><circle cx="35" cy="39" r="2.5" /><text x="65" y="35">GOOGLE MAPS</text><text className="network-caption" x="65" y="57">Được tìm thấy</text></g>
        <g className="network-node" transform="translate(390 166)"><rect width="182" height="84" rx="16" /><circle cx="35" cy="42" r="20" /><rect x="23" y="32" width="24" height="19" rx="3" /><path d="M23 38h24m-17 6 3 3-3 3m7 0h4" /><text x="65" y="35">WEBSITE</text><text className="network-caption" x="65" y="57">Được tin tưởng</text></g>
        <g className="network-node" transform="translate(72 406)"><rect width="198" height="84" rx="16" /><circle cx="35" cy="42" r="20" /><path d="m35 29 4 9 9 4-9 4-4 9-4-9-9-4 9-4Z" /><text x="65" y="35">AI &amp; NỘI DUNG</text><text className="network-caption" x="65" y="57">Nhẹ việc mỗi ngày</text></g>
        <g fill="currentColor"><circle cx="492" cy="381" r="5" /><circle cx="108" cy="297" r="4" /><circle cx="399" cy="84" r="3" /><circle cx="344" cy="484" r="3" /></g>
      </svg>
      <div className="hero-footnote"><p>Nhà hàng · Khách sạn · Spa · Dịch vụ địa phương</p><a href="#services" aria-label="Xem các dịch vụ bên dưới"><Icon name="down" size={20} /></a></div></div>
    </section>
    <section className="section container" id="services"><div className="section-heading heading-split" data-reveal><div><p className="eyebrow">Giải pháp của HRank</p><h2 className="preserve-lines">{pages.home.intro}</h2></div><p>{pages.home.introDescription}</p></div><ServiceCards /></section>
    <section className="approach-band"><SectionSignal variant="orbit" /><div className="container approach-inner"><p className="eyebrow" data-reveal>Ít hơn, nhưng đúng hơn.</p><h2 data-reveal data-motion>Không cần làm tất cả.<br />Bắt đầu từ điều <em className="motion-emphasis">cần nhất.<svg viewBox="0 0 240 16" fill="none" aria-hidden="true" focusable="false"><path className="tech-trace" pathLength="1" d="M3 10C60 2 151 2 237 7M41 14c55-5 108-5 155-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></em></h2><div className="approach-bottom" data-reveal><p>Một hồ sơ Maps rõ ràng. Một website dễ hiểu. Một nhịp nội dung đều đặn. Chọn đúng điểm bắt đầu để mỗi bước tiếp theo có ý nghĩa.</p><ArrowLink href="/ve-hrank">Tìm hiểu cách HRank làm việc</ArrowLink></div></div></section>
    <section id="pricing" className="section container home-pricing"><div data-reveal><p className="eyebrow">Rõ chi phí. Dễ lựa chọn.</p><h2>Gói dịch vụ<br />vừa với bạn.</h2><p className="muted">Tách riêng phí triển khai và phí duy trì.<br />Xem đầy đủ quyền lợi trước khi quyết định.</p><ArrowLink href="/bang-gia">So sánh các gói dịch vụ</ArrowLink></div><div className="price-preview" data-reveal>{content.plans.map((plan) => <Link href={`/bang-gia#${plan.id}`} className="price-preview-row" key={plan.id}><div><span>{plan.name}</span><p>{plan.subtitle}</p></div><strong>{new Intl.NumberFormat("vi-VN").format(plan.price)}<small>đ</small></strong><Icon name="arrow" size={20} /></Link>)}<p>Phí triển khai ban đầu. Phí duy trì và điều kiện xem tại bảng giá.</p></div></section>
    <Process compact />
    <Faq limit={3} />
    <ContactBand />
  </>;
}
