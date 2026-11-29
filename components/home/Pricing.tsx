"use client";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { compare, plans } from "@/content/site";
import { Arrow, Check, Minus } from "../Icons";

const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
};
const untilt = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.transform = ""; };

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <><Check /><span className="sr">Included</span></>;
  if (v === false) return <><Minus className="no" width={20} /><span className="sr">Not included</span></>;
  return <>{v}</>;
}

export default function Pricing() {
  const [quarter, setQuarter] = useState(false);
  const [table, setTable] = useState(false);

  return (
    <section className="section" id="pricing" aria-labelledby="price-title">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">Pricing</span><h2 id="price-title" data-reveal>Fixed monthly fee. <span className="serif lime">No surprises.</span></h2></div>
          <p data-reveal>Pick the stage you’re at. Ad spend goes straight from your account to Meta or Google, so you always own it.</p>
        </div>

        <div className="bill" role="group" aria-label="Show price per">
          <button aria-pressed={!quarter} onClick={() => setQuarter(false)}>Per month</button>
          <button aria-pressed={quarter} onClick={() => setQuarter(true)}>Per quarter</button>
        </div>

        <div className="plans" data-stagger>
          {plans.map((p) => (
            <article key={p.id} className={`plan${p.featured ? " featured" : ""}`} onPointerMove={tilt} onPointerLeave={untilt} data-reveal>
              {p.featured && <span className="badge">Most picked</span>}
              <h3>{p.name}</h3>
              <p className="for">{p.for}</p>
              <div className="price">₹{(quarter ? p.price * 3 : p.price).toLocaleString("en-IN")}<small>/{quarter ? "quarter" : "month"}</small></div>
              <div className="price-sub">{quarter ? `₹${p.price.toLocaleString("en-IN")} × 3 months` : "Billed monthly"}</div>
              <ul className="feat">{p.features.map((f) => <li key={f}><Check />{f}</li>)}</ul>
              <p className="note">{p.note}</p>
              <Link className="btn" href={`#contact`} data-plan={p.id} data-cursor="Let’s go">Start with {p.name.split(" ")[0]} <Arrow /></Link>
            </article>
          ))}
        </div>

        <div className="cmp-toggle">
          <button className="btn ghost" aria-expanded={table} aria-controls="cmp" onClick={() => setTable(!table)}>
            {table ? "Hide" : "Compare"} all features
          </button>
        </div>
        {table && (
          <div className="cmp result" id="cmp">
            <table>
              <caption className="sr">Plan comparison</caption>
              <thead><tr><th scope="col">Feature</th>{plans.map((p) => <th scope="col" key={p.id}>{p.name.split(" ")[0]}</th>)}</tr></thead>
              <tbody>
                {compare.map((r) => (
                  <tr key={r.row}><th scope="row">{r.row}</th><td><Cell v={r.launch} /></td><td><Cell v={r.growth} /></td><td><Cell v={r.scale} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
