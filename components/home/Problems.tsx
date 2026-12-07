"use client";
import { useState } from "react";
import { Arrow } from "../Icons";

export function Marquee({ items, label = "Platforms we work with" }: { items: string[]; label?: string }) {
  const platforms = items;
  const row = platforms.map((p) => <span key={p}>{p}</span>);
  return (
    <div className="marquee" aria-label={`${label}: ${platforms.join(", ")}`}>
      <div className="marquee-track" aria-hidden>{row}</div>
      <div className="marquee-track" aria-hidden>{row}</div>
    </div>
  );
}

export default function Problems({ problems }: { problems: { q: string; a: string }[] }) {
  const [i, setI] = useState(0);
  const p = problems[i];
  return (
    <section className="section" aria-labelledby="prob-title">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">Sound familiar?</span><h2 id="prob-title" data-reveal>Pick your <span className="serif sun">headache.</span></h2></div>
          <p data-reveal>Tap the problem that keeps you up at night. Here’s exactly how we fix it.</p>
        </div>
        <div className="problems">
          <div className="p-list" role="tablist" aria-label="Common problems" data-stagger>
            {problems.map((x, k) => (
              <button key={k} role="tab" id={`pt-${k}`} aria-controls="p-panel" aria-selected={k === i} className="p-btn" onClick={() => setI(k)} data-reveal>
                {x.q}<Arrow />
              </button>
            ))}
          </div>
          <div className="p-answer" role="tabpanel" id="p-panel" aria-labelledby={`pt-${i}`} aria-live="polite">
            <small>Our fix</small>
            <div key={i} className="result">
              <p>{p.a}</p>
              <div className="q">“{p.q}”</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
