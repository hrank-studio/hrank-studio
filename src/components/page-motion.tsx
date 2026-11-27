"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function PageMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;
    const animations = new Set<Animation>();
    const heading = document.querySelector("main h1");
    if (heading) {
      const entry = heading.animate([{ opacity: 0.5, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 450, easing: "cubic-bezier(.2,.7,.2,1)" });
      animations.add(entry);
      entry.onfinish = () => animations.delete(entry);
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        const animation = el.animate([{ opacity: 0.25, transform: "translateY(22px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 560, easing: "cubic-bezier(.2,.7,.2,1)", delay: Number(el.dataset.delay || 0) });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    const cancelMotion = () => { if (preference.matches) { observer.disconnect(); animations.forEach((animation) => animation.cancel()); } };
    preference.addEventListener("change", cancelMotion);
    return () => { observer.disconnect(); animations.forEach((animation) => animation.cancel()); preference.removeEventListener("change", cancelMotion); };
  }, [pathname]);
  return null;
}
