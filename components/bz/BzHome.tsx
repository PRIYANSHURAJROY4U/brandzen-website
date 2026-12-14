"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { capabilities, pillars, services } from "@/content/site";
import Mark from "../Mark";
import { Arrow, Bag, Cap, Check, Gauge, Layers, Shield, Spark, Target, Users, Wand } from "../Icons";

const orbitTags = ["Brand", "Social", "Ads", "Local SEO", "Websites", "E-commerce", "AI reels", "Influencers"];

export function BzHero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const first = !sessionStorage.getItem("bz-hero");
    sessionStorage.setItem("bz-hero", "1");
    const d = first ? 1.5 : 0.1;
    const ctx = gsap.context(() => {
      gsap.from(".line > span", { yPercent: 110, rotate: 3, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: d });
      gsap.from(".bz-hero .kicker, .hero-lead, .hero-ctas, .hero-proof", { opacity: 0, y: 24, duration: 1, ease: "expo.out", stagger: 0.08, delay: d + 0.4 });
      gsap.from(".orbit span", { opacity: 0, scale: 0.6, duration: 0.8, ease: "back.out(1.7)", stagger: 0.07, delay: d + 1.6 });
      gsap.to(".blob.sun1", { yPercent: 40, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(stage.current, { yPercent: 18, rotate: 12, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  // the mark leans toward the pointer
  useEffect(() => {
    const el = stage.current?.querySelector<HTMLElement>(".tilt");
    if (!el || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: globalThis.PointerEvent) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      el.style.transform = `translate(${x * 24}px, ${y * 24}px) rotate(${x * 8}deg)`;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  return (
    <section className="bz-hero" ref={root}>
      <div className="hero-bg" aria-hidden><div className="gridlines" /><div className="blob sun1" /><div className="blob plum1" /></div>
      <div>
        <span className="kicker">Marketing agency · India</span>
        <h1>
          <span className="line"><span>Brand.</span></span>
          <span className="line"><span>Sell.</span></span>
          <span className="line"><span className="grow">Grow.</span></span>
        </h1>
        <p className="hero-lead">
          <strong>BrandZen builds brands people remember, then turns that attention into sales.</strong> Identity, social media, ads,
          local SEO, websites and AI reels, plus Sell and Grow for e-commerce. Run by a calm, senior team from India’s tier-1 colleges.
        </p>
        <div className="hero-ctas">
          <Link href="#contact" className="btn" data-magnetic>Get a free consultation <Arrow /></Link>
          <Link href="#services" className="btn ghost" data-magnetic>See what we do</Link>
        </div>
        <div className="hero-proof">
          <span><Cap /> Tier-1 college team</span>
          <span><Shield /> Real results, not just likes</span>
          <span><Check /> Monthly, no lock-in</span>
        </div>
      </div>

      <div className="enso-stage" ref={stage} aria-hidden>
        <div className="glow" />
        <div className="tilt" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", transition: "transform .8s cubic-bezier(.16,1,.3,1)" }}>
          <div className="enso ring"><Mark sun="transparent" /></div>
          <div className="enso sunlayer"><Mark ring="transparent" /></div>
        </div>
        <div className="orbit">
          {orbitTags.map((t, i) => <span key={t} style={{ ["--r" as string]: `${(360 / orbitTags.length) * i}deg` }}><i>{t}</i></span>)}
        </div>
      </div>

      <div className="scroll-hint" aria-hidden><i />Scroll</div>
    </section>
  );
}

export function Pillars() {
  const [open, setOpen] = useState(1);
  return (
    <section className="section" id="pillars" aria-labelledby="pil-title">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">What we do</span><h2 id="pil-title" data-reveal>Three words. <span className="serif sun">One system.</span></h2></div>
          <p data-reveal>Most agencies do one of these. We connect all three, so your brand, your sales and your growth pull in the same direction.</p>
        </div>
        <div className="pillars" data-stagger>
          {pillars.map((p, i) => (
            <button key={p.k} className="pillar" aria-expanded={open === i} onClick={() => setOpen(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)} onFocus={() => setOpen(i)} data-reveal>
              <span className="num">0{i + 1}</span>
              <div>
                <span className="word">{p.word}</span>
                <div className="body" style={{ marginTop: 18 }}>
                  <p>{p.line}</p>
                  <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const icons: Record<string, React.ReactNode> = {
  brand: <Spark />, social: <Users />, ads: <Target />, seo: <Gauge />, ecom: <Bag />, reels: <Wand />, web: <Layers />,
};

const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export function Services() {
  return (
    <section className="section" id="services" aria-labelledby="svc-title">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">Services</span><h2 id="svc-title" data-reveal>Everything your brand needs <span className="serif sun">to grow.</span></h2></div>
          <p data-reveal>Hire one service or the whole team. Every engagement starts with a free audit and a clear, fixed quote.</p>
        </div>
        <div className="bento" data-stagger>
          {services.map((s) => (
            <Link key={s.k} href={s.href} className="cell" onPointerMove={spot} data-reveal data-cursor={s.href.startsWith("/") ? "Open" : undefined}>
              <span className="ico">{icons[s.k]}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="more">{s.href.startsWith("/") ? "See how it works" : "Ask for a free quote"} <Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export { capabilities };
