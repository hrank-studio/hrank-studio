"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import pages from "@/data/pages.json";
import content from "@/data/studio.json";
import BrandLogo from "./brand-logo";
import Icon from "./icon";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const offerPlan = content.plans.find((plan) => plan.id === content.headerOffer.planId);

  useEffect(() => {
    if (!open) return;
    const el = dialog.current;
    const opener = trigger.current;
    el?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnDesktop = () => { if (window.innerWidth >= 1000) setOpen(false); };
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      el?.close();
      document.body.style.overflow = previous;
      opener?.focus();
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);

  const current = (href: string) => pathname === href || (href === "/dich-vu" && pathname.startsWith("/dich-vu/"));
  return (
    <>
      <a className="skip-link" href="#main">Đến nội dung chính</a>
      <div className="announcement"><div className="container announcement-inner"><span>{content.headerOffer.title}{offerPlan && <strong>từ {new Intl.NumberFormat("vi-VN").format(offerPlan.price)}đ</strong>}</span><Link href="/bang-gia">Xem bảng giá <Icon name="arrow" size={14} /></Link></div></div>
      <header className="site-header"><div className="container header-inner">
        <Link className="brand" href="/" aria-label="HRank Studio - Trang chủ"><BrandLogo preload /></Link>
        <nav className="desktop-navigation" aria-label="Điều hướng chính">{pages.navigation.map((item) => <Link key={item.href} href={item.href} aria-current={current(item.href) ? "page" : undefined}>{item.label}</Link>)}</nav>
        <Link href="/lien-he" className="button button-dark header-cta">Bắt đầu cùng HRank <Icon name="arrow" size={17} /></Link>
        <button ref={trigger} className="icon-button mobile-toggle" aria-label="Mở menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}><Icon name="menu" /></button>
      </div></header>
      <dialog ref={dialog} id="mobile-menu" className="mobile-menu" aria-labelledby="menu-title" onCancel={() => setOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
        <div className="mobile-menu-top"><span id="menu-title">HRank Studio</span><button autoFocus className="icon-button" aria-label="Đóng menu" onClick={() => setOpen(false)}><Icon name="close" /></button></div>
        <nav aria-label="Điều hướng trên điện thoại">{pages.navigation.map((item) => <Link key={item.href} href={item.href} aria-current={current(item.href) ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}<Icon name="right" /></Link>)}</nav>
        <p>Hiện diện để được chọn.</p>
      </dialog>
    </>
  );
}
