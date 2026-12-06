"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function PageMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window)) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement | SVGElement>("[data-reveal], [data-motion]"));
    const heading = document.querySelector("main h1");
    let headingAnimation: Animation | undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target as HTMLElement | SVGElement;
        el.dataset.inView = String(entry.isIntersecting);
      });
    }, { rootMargin: "40px 0px", threshold: 0 });
    const updateMotion = () => {
      observer.disconnect();
      headingAnimation?.cancel();
      if (preference.matches) {
        targets.forEach((el) => { delete el.dataset.revealReady; delete el.dataset.inView; });
        return;
      }
      const positions = targets.map((el) => el.getBoundingClientRect());
      targets.forEach((el, index) => {
        const visible = positions[index].top < window.innerHeight + 40 && positions[index].bottom > -40;
        el.dataset.inView = String(visible);
        el.style.setProperty("--reveal-delay", `${Math.min(160, Math.max(0, Number(el.dataset.delay) || 0))}ms`);
        if (el.hasAttribute("data-reveal")) el.dataset.revealReady = "true";
        observer.observe(el);
      });
      if (heading && !heading.closest("[data-reveal]") && typeof Element.prototype.animate === "function") {
        headingAnimation = heading.animate([{ opacity: 0.5, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 450, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
    };
    updateMotion();
    preference.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      headingAnimation?.cancel();
      targets.forEach((el) => { delete el.dataset.revealReady; delete el.dataset.inView; el.style.removeProperty("--reveal-delay"); });
      preference.removeEventListener("change", updateMotion);
    };
  }, [pathname]);
  return null;
}
