"use client";
import Link from "next/link";
import { useState } from "react";
import { plans } from "@/content/site";
import { Arrow } from "../Icons";

const Q = [
  { q: "Where is your online business today?", a: ["Haven’t started selling online yet", "Selling, but sales are inconsistent", "Steady sales, ready to scale hard"] },
  { q: "Roughly how much do you sell online each month?", a: ["Under ₹1 lakh", "₹1–5 lakh", "₹5 lakh+"] },
  { q: "What do you want us to run?", a: ["Meta ads and a few creatives", "Meta + Google with weekly tracking", "Everything: ads, CRO, SKU profit, retention"] },
];

export function Finder() {
  const [ans, setAns] = useState<number[]>([]);
  const step = ans.length;
  const done = step === Q.length;
  const idx = done ? Math.min(2, Math.round(ans.reduce((a, b) => a + b, 0) / Q.length)) : 0;
  const plan = plans[idx];

  return (
    <section className="section" id="plan-finder" aria-labelledby="finder-title">
      <div className="wrap finder">
        <div className="finder-intro" data-reveal>
          <div>
            <span className="kicker">30-second plan finder</span>
            <h2 id="finder-title" style={{ marginTop: 16 }}>Not sure which plan?</h2>
          </div>
          <div>
            <p>Three quick questions. We’ll point you to the plan that fits where you are now. You can switch plans any month.</p>
            <div className="finder-steps" aria-hidden style={{ marginTop: 22 }}>{Q.map((_, i) => <i key={i} className={i < step ? "on" : ""} />)}</div>
          </div>
        </div>

        <div className="finder-q" aria-live="polite" data-reveal>
          {!done ? (
            <div key={step} className="result">
              <span className="kicker">Question {step + 1} of {Q.length}</span>
              <h3>{Q[step].q}</h3>
              <div className="answers">
                {Q[step].a.map((a, i) => (
                  <button key={a} className="answer" onClick={() => setAns([...ans, i])}>{a}<Arrow /></button>
                ))}
              </div>
              {step > 0 && <button className="link-btn" style={{ marginTop: 18 }} onClick={() => setAns(ans.slice(0, -1))}>Back</button>}
            </div>
          ) : (
            <div className="result" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
              <span className="kicker">Your best fit</span>
              <h3 style={{ marginBottom: 0 }}>{plan.name}</h3>
              <div className="price">₹{plan.price.toLocaleString("en-IN")}<small>/month</small></div>
              <p className="mute">{plan.for}</p>
              <ul>{plan.features.slice(0, 4).map((f) => <li key={f}>+ {f}</li>)}</ul>
              <div className="result-actions">
                <Link href="#contact" className="btn" data-plan={plan.id}>Book a free audit <Arrow /></Link>
                <button className="link-btn" onClick={() => setAns([])}>Start over</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

function Range({ id, label, min, max, step, value, set, fmt }: { id: string; label: string; min: number; max: number; step: number; value: number; set: (n: number) => void; fmt: (n: number) => string }) {
  return (
    <div className="range-row">
      <div className="range-top"><label htmlFor={id}>{label}</label><output htmlFor={id}>{fmt(value)}</output></div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} style={{ ["--p" as string]: `${((value - min) / (max - min)) * 100}%` }} onChange={(e) => set(+e.target.value)} />
    </div>
  );
}

export function ProfitCalc() {
  const [orders, setOrders] = useState(600);
  const [aov, setAov] = useState(899);
  const [cod, setCod] = useState(60);
  const [rto, setRto] = useState(25);
  const [ship, setShip] = useState(140);

  const cut = 0.3; // illustrative 30% relative reduction
  const codOrders = orders * (cod / 100);
  const rtoNow = codOrders * (rto / 100);
  const rtoNew = rtoNow * (1 - cut);
  const lossNow = rtoNow * ship;
  const lossNew = rtoNew * ship;
  const saved = lossNow - lossNew;
  const recovered = (rtoNow - rtoNew) * aov;
  const max = Math.max(lossNow, 1);

  return (
    <section className="section" id="calculator" aria-labelledby="calc-title">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">RTO profit calculator</span><h2 id="calc-title" data-reveal>How much are returns <span className="serif lime">costing you?</span></h2></div>
          <p data-reveal>Move the sliders to match your store. See what failed COD deliveries burn every month, and what cutting them is worth.</p>
        </div>
        <div className="calc">
          <div className="calc-in" data-reveal>
            <Range id="o" label="Orders per month" min={50} max={5000} step={50} value={orders} set={setOrders} fmt={(n) => n.toLocaleString("en-IN")} />
            <Range id="a" label="Average order value" min={199} max={5000} step={50} value={aov} set={setAov} fmt={inr} />
            <Range id="c" label="COD share of orders" min={0} max={100} step={5} value={cod} set={setCod} fmt={(n) => n + "%"} />
            <Range id="r" label="RTO rate on COD" min={5} max={50} step={1} value={rto} set={setRto} fmt={(n) => n + "%"} />
            <Range id="s" label="Shipping lost per RTO (forward + return)" min={60} max={300} step={10} value={ship} set={setShip} fmt={inr} />
          </div>
          <div className="calc-out" aria-live="polite" data-reveal>
            <div className="out-grid">
              <div className="out"><small>Parcels returned / month</small><b>{Math.round(rtoNow).toLocaleString("en-IN")}</b></div>
              <div className="out"><small>Shipping burned / month</small><b>{inr(lossNow)}</b></div>
            </div>
            <div className="compare-bars" aria-hidden>
              <div className="cbar">Today<span><b style={{ width: `${(lossNow / max) * 100}%`, background: "var(--coral)" }} /></span></div>
              <div className="cbar">With us<span><b style={{ width: `${(lossNew / max) * 100}%`, background: "var(--lime)" }} /></span></div>
            </div>
            <div className="gain">
              <small>If RTO drops by 30%</small>
              <b>{inr(saved * 12)}/yr</b>
              <p>saved on shipping, plus about {inr(recovered)} a month in orders that actually get delivered.</p>
            </div>
            <p className="disclaim">Illustrative estimate. The 30% reduction is an example, not a guarantee. Real results depend on your category, pin codes and courier mix.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
