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
      <span className="word">SellandGrow</span>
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
        <a className="wa" href={`https://wa.me/${wa}?text=${encodeURIComponent("Hi SellandGrow, I want to grow my online sales.")}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" data-cursor="Chat"><WhatsApp /></a>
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
          <p>Performance marketing, store launches, social media and AI reels for Indian sellers who want profit, not just traffic.</p>
        </div>
        <div>
          <h4>Grow</h4>
          <ul>
            <li><Link href="/#growth-map">How we grow</Link></li>
            <li><Link href="/#launch-kit">Launch kit</Link></li>
            <li><Link href="/#pricing">Pricing</Link></li>
            <li><Link href="/#calculator">Profit calculator</Link></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><Link href="/social-media/">Social media &amp; influencers</Link></li>
            <li><Link href="/ai-reels/">AI reel generation</Link></li>
            <li><Link href="/#plan-finder">Find your plan</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            {c.email && <li><a href={`mailto:${c.email}`}>{c.email}</a></li>}
            {c.phone && <li><a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></li>}
            {c.whatsapp && <li><a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener">WhatsApp us</a></li>}
            {c.instagram && <li><a href={c.instagram} target="_blank" rel="noopener">Instagram</a></li>}
            <li><Link href="/#contact">Book a free audit</Link></li>
          </ul>
        </div>
      </div>
      <p className="giant" aria-hidden>Selland<em>Grow</em></p>
      <div className="legal"><span>© {new Date().getFullYear()} SellandGrow. All rights reserved.</span><span>Sell more. Grow smarter.</span></div>
    </footer>
  );
}
