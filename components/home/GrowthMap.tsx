"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stages } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

// Stage nodes on a rising, slightly dipping growth curve.
const P = [
  [90, 440], [300, 330], [500, 385], [710, 225], [915, 120],
] as const;
// Tool satellites per stage: [label, dx, dy]
const SAT: [string, number, number][][] = [
  [["Analytics", -10, -120], ["Marketplaces", 90, 90]],
  [["Meta", -80, -120], ["Google", 70, -130]],
  [["Shopify", -120, 120], ["Razorpay", 0, 140], ["Shiprocket", 130, 110]],
  [["Instagram", -110, -110], ["YouTube", 40, -140]],
  [["WhatsApp", -20, -95], ["CRM", 30, 130]],
];

function curve() {
  let d = `M${P[0][0]},${P[0][1]}`;
  for (let i = 1; i < P.length; i++) {
    const [x0, y0] = P[i - 1], [x1, y1] = P[i];
    const cx = (x0 + x1) / 2;
    d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  return d;
}
const D = curve();

export default function GrowthMap() {
  const sec = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const active = Math.min(stages.length - 1, Math.floor(p * stages.length * 0.999));
  const reached = (i: number) => p * stages.length >= i + 0.15 || p >= 0.999;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setP(1); return; }
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const st = ScrollTrigger.create({
        trigger: pin.current, start: "top top", end: "+=260%", pin: true, scrub: true,
        onUpdate: (s) => setP(s.progress),
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);

  const s = stages[active];

  return (
    <section className="map-sec" id="growth-map" ref={sec} aria-labelledby="map-title">
      <div className="map-pin" ref={pin}>
        <div className="map-head">
          <div>
            <span className="kicker">The growth map</span>
            <h2 id="map-title" style={{ marginTop: 14 }}>From first click<br />to <span className="serif lime">repeat buyer.</span></h2>
          </div>
          <div className="map-steps" aria-hidden><b>{s.n}</b>/05</div>
        </div>
        <div className="map-body">
          <svg className="map-svg" viewBox="0 0 1000 560" role="img" aria-label="Five-stage growth workflow: find the intent, strategize, launch, test and optimise, scale and retain">
            <defs>
              <linearGradient id="flowgrad" x1="0" x2="1">
                <stop offset="0" stopColor="#8b6cff" /><stop offset="1" stopColor="#c8ff2e" />
              </linearGradient>
              <mask id="flowmask">
                <path d={D} pathLength={1} stroke="#fff" strokeWidth={40} fill="none" strokeDasharray="1 1" strokeDashoffset={1 - p} />
              </mask>
              <path id="flowpath" d={D} />
            </defs>

            {SAT.map((group, i) => group.map(([label, dx, dy]) => {
              const [x, y] = P[i], sx = x + dx, sy = y + dy, w = label.length * 9 + 30;
              const on = reached(i);
              return (
                <g key={label} className={`sat${on ? " on" : ""}`}>
                  <line className={`spoke${on ? " on" : ""}`} x1={x} y1={y} x2={sx} y2={sy} />
                  <rect x={sx - w / 2} y={sy - 18} width={w} height={36} rx={18} />
                  <text x={sx} y={sy + 5}>{label}</text>
                </g>
              );
            }))}

            <path className="track" d={D} />
            <path className="flow" d={D} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />

            <g mask="url(#flowmask)">
              {[0, 1, 2, 3].map((k) => (
                <circle key={k} className="packet" r={5}>
                  <animateMotion dur="4s" begin={`${k}s`} repeatCount="indefinite"><mpath href="#flowpath" /></animateMotion>
                </circle>
              ))}
            </g>

            {P.map(([x, y], i) => (
              <g key={i} className={`node${reached(i) ? " on" : ""}${i === active ? " active" : ""}`}>
                <circle className="halo" cx={x} cy={y} r={30} />
                <circle className="ring" cx={x} cy={y} r={30} />
                <text x={x} y={y + 8}>{stages[i].n}</text>
                <text className="lbl" x={x} y={y + (i % 2 ? -46 : 58)} textAnchor="middle">{stages[i].title}</text>
              </g>
            ))}
          </svg>

          <aside className="map-card" aria-live="polite">
            <div className="map-card-inner" key={active}>
              <div className="n">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <div className="tools">{s.tools.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </div>
          </aside>
        </div>
      </div>

      <ol className="map-mobile">
        {stages.map((st) => (
          <li className="mstep" key={st.n} data-reveal>
            <span className="n">{st.n}</span>
            <h3>{st.title}</h3>
            <p>{st.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
