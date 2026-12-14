"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Arrow, Cap, Check, Rocket, Shield, Undo } from "../Icons";
import Mark from "../Mark";

// Illustrative numbers for the dashboard widget. Labelled as a sample on the page.
const series = [18, 22, 20, 27, 25, 31, 29, 36, 34, 42, 40, 49, 47, 56];

function sparkPath(vals: number[], w: number, h: number) {
  const max = Math.max(...vals), min = Math.min(...vals);
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * w, h - ((v - min) / (max - min)) * (h - 10) - 5]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  return d;
}

function useTicker(to: number, ms = 1800, delay = 1500) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf = 0; const t = setTimeout(() => {
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / ms);
        setV(to * (1 - (1 - k) ** 4));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [to, ms, delay]);
  return v;
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const rev = useTicker(248600);
  const roas = useTicker(3.4);
  const rto = useTicker(11);
  const [orders, setOrders] = useState(0);

  // orders tick up like a live feed
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setOrders(412); return; }
    setOrders(386);
    const id = setInterval(() => setOrders((o) => o + 1 + Math.round(Math.random())), 2600);
    return () => clearInterval(id);
  }, []);

  // entrance choreography
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const first = !sessionStorage.getItem("sg-hero");
    sessionStorage.setItem("sg-hero", "1");
    const d = first ? 1.5 : 0.1;
    const ctx = gsap.context(() => {
      gsap.from(".line > span", { yPercent: 110, rotate: 4, duration: 1.2, ease: "expo.out", stagger: 0.09, delay: d });
      gsap.from(".hero .sg-badge, .hero-lead, .hero-ctas, .hero-proof", { opacity: 0, y: 24, duration: 1, ease: "expo.out", stagger: 0.08, delay: d + 0.35 });
      gsap.from(".board", { opacity: 0, y: 60, rotateX: 18, duration: 1.4, ease: "expo.out", delay: d + 0.2 });
      gsap.from(".float-card", { opacity: 0, scale: 0.8, duration: 0.9, ease: "back.out(1.8)", stagger: 0.15, delay: d + 0.8 });
      gsap.from(".spark path.l", { strokeDasharray: 900, strokeDashoffset: 900, duration: 2, ease: "power2.inOut", delay: d + 0.6 });
      // blobs drift with scroll
      gsap.to(".blob.b1", { yPercent: 40, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  // 3D tilt follows pointer
  useEffect(() => {
    const el = board.current;
    if (!el || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  const W = 400, H = 110, d = sparkPath(series, W, H);

  return (
    <section className="hero" ref={root}>
      <div className="hero-bg" aria-hidden><div className="gridlines" /><div className="blob b1" /><div className="blob b2" /></div>
      <div>
        <span className="sg-badge"><Mark /> <span><b>Sell and Grow</b> by BrandZen · e-commerce</span></span>
        <h1>
          <span className="line"><span>Sell more.</span></span>
          <span className="line"><span><span className="amp">&amp;</span>Grow</span></span>
          <span className="line"><span>smarter.</span></span>
        </h1>
        <p className="hero-lead">
          <strong>We launch, run and scale online stores for Indian sellers.</strong> Ads, creatives, RTO control and retention,
          handled by BrandZen’s team from India’s tier-1 colleges. Plans from <strong>₹4,999/month</strong>.
        </p>
        <div className="hero-ctas">
          <Link href="#plan-finder" className="btn" data-magnetic>Find my plan <Arrow /></Link>
          <Link href="#growth-map" className="btn ghost" data-magnetic>See how we grow</Link>
        </div>
        <div className="hero-proof">
          <span><Cap /> Tier-1 college team</span>
          <span><Shield /> Profit-first, not vanity ROAS</span>
          <span><Check /> Monthly plans, no lock-in</span>
        </div>
      </div>

      <div className="board-wrap" aria-label="Sample growth dashboard (illustrative numbers)" role="img">
        <div className="board" ref={board}>
          <div className="board-top"><span>Growth board · last 14 days</span><span className="live"><i />Live</span></div>
          <div className="board-big">₹{Math.round(rev).toLocaleString("en-IN")}</div>
          <div className="board-sub">Net revenue <b>▲ 38%</b> vs previous period</div>
          <svg className="spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="sparkfill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#ff7a2f" stopOpacity=".35" /><stop offset="1" stopColor="#ff7a2f" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="a" d={`${d} L${W},${H} L0,${H} Z`} />
            <path className="l" d={d} />
          </svg>
          <div className="tiles">
            <div className="tile"><small>ROAS</small><b>{roas.toFixed(1)}x</b></div>
            <div className="tile"><small>Orders</small><b>{orders}</b></div>
            <div className="tile"><small>RTO rate</small><b className="down">{Math.round(rto)}%</b></div>
          </div>
          <div className="float-card fc1"><span className="ic"><Rocket /></span><div><b>New order · Pune</b><small>Prepaid · ₹1,299</small></div></div>
          <div className="float-card fc2"><span className="ic"><Undo /></span><div><b>RTO down 9 pts</b><small>COD confirmation on</small></div></div>
        </div>
        <p className="illus">Sample dashboard. Illustrative numbers.</p>
      </div>

      <div className="scroll-hint" aria-hidden><i />Scroll</div>
    </section>
  );
}
