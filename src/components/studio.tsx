"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type data from "@/data/studio.json";
import Icon from "./icon";
import HeroIntroduction from "./hero-experience";
import ServiceSolutions from "./impact-analysis";
import BrandLogo from "./brand-logo";

type Content = typeof data;
const money = (amount: number) => new Intl.NumberFormat("vi-VN").format(amount);

function Brand({ variant = "horizontal" }: { variant?: "horizontal" | "vertical" }) {
  return (
    <a href="#overview" className="brand" aria-label="HRank Studio — Trang chủ">
      <BrandLogo variant={variant} preload={variant === "horizontal"} />
    </a>
  );
}

export default function Studio({ content }: { content: Content }) {
  const [active, setActive] = useState("overview");
  const headerRef = useRef<HTMLElement>(null);
  const offerRef = useRef<HTMLDivElement>(null);
  const offerPlan = content.plans.find((plan) => plan.id === content.headerOffer.planId);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section:not(#overview)"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.reveal = "visible";
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
    sections.forEach((section) => {
      section.dataset.reveal = "pending";
      observer.observe(section);
    });
    const revealFocused = (event: FocusEvent) => {
      const section = (event.target as HTMLElement).closest<HTMLElement>("[data-reveal]");
      if (section) {
        section.dataset.reveal = "visible";
        observer.unobserve(section);
      }
    };
    const revealAll = () => {
      if (!preference.matches) return;
      sections.forEach((section) => { section.dataset.reveal = "visible"; });
      observer.disconnect();
    };
    document.addEventListener("focusin", revealFocused);
    preference.addEventListener("change", revealAll);
    return () => {
      observer.disconnect();
      sections.forEach((section) => { delete section.dataset.reveal; });
      document.removeEventListener("focusin", revealFocused);
      preference.removeEventListener("change", revealAll);
    };
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let sectionObserver: IntersectionObserver | undefined;
    const updateHeader = () => {
      const height = header.getBoundingClientRect().height;
      header.parentElement?.style.setProperty("--site-header-height", `${height}px`);
      header.parentElement?.style.setProperty("--site-offer-height", `${offerRef.current?.getBoundingClientRect().height ?? 0}px`);
      sectionObserver?.disconnect();
      if (!("IntersectionObserver" in window)) return;
      sectionObserver = new IntersectionObserver((entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      }, { rootMargin: `-${height}px 0px -55% 0px` });
      content.navigation.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section) sectionObserver?.observe(section);
      });
    };
    updateHeader();
    const resizeObserver = new ResizeObserver(updateHeader);
    resizeObserver.observe(header);
    if (offerRef.current) resizeObserver.observe(offerRef.current);
    return () => {
      sectionObserver?.disconnect();
      resizeObserver.disconnect();
    };
  }, [content.navigation]);

  return (
    <div className="site">
      <a className="skip-link" href="#main">Đến nội dung chính</a>
      <div ref={offerRef} className="offer-bar">
        <div className="site-container offer-inner">
          <div className="offer-message"><span className="offer-label">{content.headerOffer.label}</span><p>{content.headerOffer.title}{offerPlan && <strong> Từ {money(offerPlan.price)}đ</strong>}</p></div>
          <a href="#pricing" className="offer-link">{content.headerOffer.cta}<Icon name="arrow" size={14} /></a>
        </div>
      </div>
      <header ref={headerRef} className="site-header two-tier-header">
        <div className="site-container header-inner">
          <Brand />
          <nav className="slim-navigation" aria-label="Điều hướng chính">
            {content.navigation.filter((item) => ["services", "pricing", "contact"].includes(item.id)).map((item) => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>{item.id === "pricing" ? "Bảng giá" : item.id === "contact" ? "Liên hệ" : item.label}</a>)}
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="overview" className="fullbleed-hero" aria-labelledby="hero-title">
          <Image className="hero-background" src={content.media.hero.src} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="site-container hero-stage">
            <HeroIntroduction brand={content.brand} />
            <div className="hero-bottom">
              <p>Nhà hàng, khách sạn, spa<br className="hero-mobile-break" /> & dịch vụ địa phương.</p>
              <a className="hero-explore" href="#services">Khám phá giải pháp<Icon name="down" size={18} /></a>
              <span className="hero-photo-credit">Ảnh minh họa</span>
            </div>
          </div>
        </section>

        <ServiceSolutions content={content} />

        <section id="pricing" className="section pricing-section site-container">
          <div className="section-heading"><div><p className="eyebrow">CHI PHÍ DỊCH VỤ</p><h2>Chọn gói vừa nhu cầu.</h2></div></div>
          <div className="pricing-grid">{content.plans.map((plan) => <article className={`price-card ${plan.featured ? "featured" : ""}`} key={plan.id}><div className="plan-heading"><span className="plan-icon"><Icon name={plan.featured ? "layers" : plan.id === "starter" ? "leaf" : "spark"} size={24} /></span>{plan.featured && <span className="popular-label">HRANK ĐỀ XUẤT</span>}</div><h3>{plan.name}</h3><p className="plan-subtitle">{plan.subtitle}</p><div className="price">{money(plan.price)}<span>đ</span></div><p className="setup-label">Triển khai ban đầu</p><p className="maintenance">Duy trì <strong>{money(plan.maintenance)}đ</strong> / tháng</p><a href={content.brand.zalo} target="_blank" rel="noopener noreferrer" className={`button ${plan.featured ? "button-primary" : "button-outline"}`} >Tư vấn gói này <Icon name="arrow" size={17} /></a><ul className="plan-features">{plan.features.slice(0, 3).map((feature) => <li key={feature}><Icon name="check" size={15} />{feature}</li>)}</ul><details className="plan-details"><summary>Quyền lợi & điều kiện <Icon name="down" size={14} /></summary><ul>{plan.features.slice(3).map((feature) => <li key={feature}>{feature}</li>)}</ul><p>{plan.note}</p></details></article>)}</div>
          <p className="pricing-short-note">2 / 4 / 8 là số từ khóa, không phải thứ hạng. Gói Khởi đầu chọn từ khóa ngẫu nhiên trong danh sách đề xuất.</p>
          <details className="pricing-terms"><summary><span><span className="info-symbol">i</span> Chỉ tính phí duy trì sau khi SEO lên top</span><span>Chi phí & điều kiện <Icon name="down" size={15} /></span></summary><div><p>Vị trí mục tiêu, khu vực đo và điều kiện tính phí được thống nhất trước khi triển khai; không cam kết thứ hạng hoặc thời hạn trên trang này.</p>{content.pricingNotes.map((note) => <p key={note}>{note}</p>)}<p>Phạm vi SEO tham khảo: 1–5 km. Map mới thường khoảng 2–4 tuần, tùy độ cạnh tranh và tình trạng hồ sơ; không phải cam kết thứ hạng hoặc thời hạn.</p></div></details>
        </section>

        <section id="process" className="section process-compact site-container" aria-labelledby="process-title">
          <div className="section-heading"><div><p className="eyebrow">CÁCH LÀM VIỆC</p><h2 id="process-title">Rõ từng bước.</h2></div></div>
          <ol className="process-steps">{content.steps.map((step) => <li className="process-step" key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol>
        </section>

        <section id="faq" className="section faq-section site-container"><div><h2>Câu hỏi thường gặp.</h2></div><div className="faq-list">{content.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</div></section>

        <section id="contact" className="contact-section">
          <div className="site-container contact-compact">
            <div><p className="eyebrow">TRAO ĐỔI VỚI HRANK</p><h2>Doanh nghiệp bạn<br />nên bắt đầu từ đâu?</h2><p>Gửi link Google Map hoặc website. Cùng xem hướng phù hợp.</p></div>
            <div className="contact-actions"><a className="button button-primary" href={content.brand.zalo} target="_blank" rel="noopener noreferrer">Nhắn Zalo<Icon name="arrow" size={18} /></a><a className="text-link" href={`tel:${content.brand.phoneHref}`}><Icon name="phone" size={18} />{content.brand.phone}</a></div>
          </div>
        </section>
      </main>
      <footer className="site-container footer"><div className="footer-top"><Brand variant="vertical" /><p>Đội ngũ nhỏ. Giá trị thực. Cùng bạn đi xa.</p><a href="#overview" className="text-link">Về đầu trang <Icon name="arrow" size={15} /></a></div><div className="footer-bottom"><p>© 2026 HRank Studio.</p><p>{content.media.credit}</p></div></footer>
    </div>
  );
}
