"use client";
import type { PointerEvent } from "react";
import { usps } from "@/content/site";
import { Coins, Flask, Gauge, Layers, Repeat, Rocket, Undo } from "../Icons";

const icons: Record<string, React.ReactNode> = {
  profit: <Coins />, rto: <Undo />, lab: <Flask />, launch: <Rocket />, dash: <Gauge />, crm: <Repeat />, ops: <Layers />,
};

const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function Viz({ k }: { k: string }) {
  if (k === "profit") return (
    <div className="viz mini-bars" aria-hidden>
      {[30, 42, 38, 55, 50, 62, 58, 74, 70, 88].map((h, i) => <i key={i} style={{ ["--h" as string]: `${h}%` }} />)}
    </div>
  );
  if (k === "rto") return <div className="viz"><div className="rto-meter" aria-hidden><b /></div><p style={{ fontSize: 13, marginTop: 10 }}>Hover to see returns shrink.</p></div>;
  return null;
}

export default function Bento() {
  return (
    <section className="section" aria-labelledby="usp-title">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">Why Sell and Grow</span><h2 id="usp-title" data-reveal>Seven things other agencies <span className="serif sun">skip.</span></h2></div>
          <p data-reveal>We don’t stop at clicks. We own the whole path from ad to doorstep to second order.</p>
        </div>
        <div className="bento" data-stagger>
          {usps.map((u) => (
            <article key={u.k} className="cell" onPointerMove={spot} data-reveal>
              <span className="ico">{icons[u.k]}</span>
              <div>
                <h3>{u.title}</h3>
                <p>{u.body}</p>
                <Viz k={u.k} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
