"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// Land just below the fixed nav, skipping a section's own top padding so the heading sits in view.
export const anchorOffset = (el: HTMLElement) => {
  const pad = parseFloat(getComputedStyle(el).paddingTop) || 0;
  if (el.classList.contains("map-sec")) return pad; // pinned map: land where the pin starts
  if (el.classList.contains("section")) return Math.max(0, pad - 40) - 100;
  return -100;
};

/**
 * Global motion layer:
 * - Lenis smooth scroll synced with GSAP ScrollTrigger
 * - [data-reveal] fade-up on scroll (staggered inside [data-stagger])
 * - top scroll-progress bar
 * Skipped entirely under prefers-reduced-motion.
 */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    (window as unknown as { lenis?: Lenis }).lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // anchor links go through Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
      if (!a) return;
      const url = new URL(a.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const el = document.querySelector(url.hash);
      if (!el) return;
      e.preventDefault();
      // capture phase + preventDefault: Next.js Link sees defaultPrevented and skips its own scroll
      lenis.scrollTo(el as HTMLElement, { offset: anchorOffset(el as HTMLElement) });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = document.querySelector<HTMLElement>(".progress");
    if (still) return;
    document.documentElement.classList.add("rv-ready");

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const group = el.closest("[data-stagger]");
        const i = group ? [...group.querySelectorAll("[data-reveal]")].indexOf(el) : 0;
        gsap.to(el, {
          opacity: 1, y: 0, duration: 1, ease: "expo.out", delay: Math.min(i, 6) * 0.08,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      if (bar) {
        gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      }
    });
    // After pins and layout settle, land exactly on the #section the URL asks for
    // (covers links like /#contact clicked from another page).
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      const h = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (h) {
        const l = (window as unknown as { lenis?: Lenis }).lenis;
        if (l) l.scrollTo(h, { offset: anchorOffset(h), immediate: true }); else h.scrollIntoView();
      }
    }, 450);
    return () => { clearTimeout(t); ctx.revert(); };
  }, [path]);

  return null;
}
