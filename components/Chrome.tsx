"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { ArrowUp, WhatsApp } from "./Icons";
import { Logo } from "./Nav";

export function Preloader() {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || sessionStorage.getItem("sg-loaded")) { setGone(true); return; }
    sessionStorage.setItem("sg-loaded", "1");
    const t0 = performance.now(), dur = 1300;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      setN(Math.round(100 * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(step);
      else setTimeout(() => setGone(true), 250);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;
  return (
    <div className="preloader" aria-hidden style={{ clipPath: n >= 100 ? "inset(0 0 100% 0)" : "inset(0)", transition: "clip-path .7s cubic-bezier(.76,0,.24,1)" }}>
      <span className="word">BrandZen</span>
      <div className="count">{n}<i>%</i></div>
      <div className="bar"><b style={{ transform: `scaleX(${n / 100})` }} /></div>
    </div>
  );
}

export function Fab() {
  const [top, setTop] = useState(false);
  useEffect(() => {
    const on = () => setTop(scrollY > 900);
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const toTop = () => {
    const l = (window as unknown as { lenis?: { scrollTo: (n: number) => void } }).lenis;
    if (l) l.scrollTo(0); else scrollTo({ top: 0, behavior: "smooth" });
  };
  const wa = site.contact.whatsapp;
  return (
    <div className="fab">
      <button className={`top${top ? "" : " off"}`} onClick={toTop} aria-label="Back to top" tabIndex={top ? 0 : -1}><ArrowUp /></button>
      {wa ? (
        <a className="wa" href={`https://wa.me/${wa}?text=${encodeURIComponent("Hi BrandZen, I want to grow my brand.")}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" data-cursor="Chat"><WhatsApp /></a>
      ) : (
        <Link className="wa" href="/#contact" aria-label="Talk to us" data-cursor="Talk"><WhatsApp /></Link>
      )}
    </div>
  );
}

export function Footer() {
  const c = site.contact;
  return (
    <footer className="footer">
      <div className="foot-grid">
        <div>
          <Logo />
          <p>A marketing agency for brands that want to be remembered and chosen. Brand. Sell. Grow.</p>
        </div>
        <div>
          <h4>BrandZen</h4>
          <ul>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#method">The Zen method</Link></li>
            <li><Link href="/social-media/">Social media</Link></li>
            <li><Link href="/ai-reels/">AI reels</Link></li>
          </ul>
        </div>
        <div>
          <h4>SellandGrow</h4>
          <ul>
            <li><Link href="/sellandgrow/">E-commerce growth</Link></li>
            <li><Link href="/sellandgrow/#pricing">Plans &amp; pricing</Link></li>
            <li><Link href="/sellandgrow/#launch-kit">Launch kit</Link></li>
            <li><Link href="/sellandgrow/#calculator">RTO calculator</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            {c.email && <li><a href={`mailto:${c.email}`}>{c.email}</a></li>}
            {c.phone && <li><a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></li>}
            {c.whatsapp && <li><a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener">WhatsApp us</a></li>}
            {c.instagram && <li><a href={c.instagram} target="_blank" rel="noopener">Instagram {site.handle}</a></li>}
            <li><Link href="/#contact">Book a free audit</Link></li>
          </ul>
        </div>
      </div>
      <p className="giant" aria-hidden>Brand<em>Zen</em></p>
      <div className="legal"><span>© {new Date().getFullYear()} BrandZen. All rights reserved.</span><span>Brand. Sell. Grow.</span></div>
    </footer>
  );
}
