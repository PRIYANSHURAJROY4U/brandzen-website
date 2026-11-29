"use client";
import { useState } from "react";
import { kit } from "@/content/site";
import { Check } from "../Icons";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

function Opts({ name, list, value, set }: { name: string; list: { label: string; note?: string }[]; value: number; set: (n: number) => void }) {
  return (
    <fieldset className="seg">
      <legend>{name}</legend>
      <div className="opts">
        {list.map((o, i) => (
          <label className="opt" key={o.label} title={o.note}>
            <input type="radio" name={name} checked={value === i} onChange={() => set(i)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function LaunchKit() {
  const [done, setDone] = useState<boolean[]>(() => kit.services.map((_, i) => i < 3));
  const [dom, setDom] = useState(0);
  const [store, setStore] = useState(0);
  const [ship, setShip] = useState(1);
  const [sales, setSales] = useState(100000);

  const count = done.filter(Boolean).length;
  const st = kit.store[store], sh = kit.shipping[ship], dm = kit.domain[dom];
  const monthly = st.monthly + sh.monthly;
  const yearOne = monthly * 12 + dm.yearly;
  const rzp = sales * kit.razorpay.fee;
  const pct = ((sales - 10000) / (1000000 - 10000)) * 100;

  return (
    <section className="section" id="launch-kit" aria-labelledby="kit-title">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">Launch kit</span><h2 id="kit-title" data-reveal>Your store, <span className="serif lime">live.</span> Every cost upfront.</h2></div>
          <p data-reveal>New to selling online? We set up everything below. Tick what you already have, then see what the tools will cost you.</p>
        </div>

        <div className="kit">
          <div className="kit-panel" data-reveal>
            <h3>What we set up for you</h3>
            <p>Tick off anything you already have.</p>
            <div className="checks">
              {kit.services.map((s, i) => (
                <label className="check" key={s}>
                  <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((v, k) => (k === i ? !v : v)))} />
                  <span className="box"><Check /></span>{s}
                </label>
              ))}
            </div>
            <div className="kit-progress" aria-live="polite">
              <span>{count}/{kit.services.length} ready</span>
              <span className="track"><b style={{ width: `${(count / kit.services.length) * 100}%` }} /></span>
              <span>{kit.services.length - count} for us</span>
            </div>
          </div>

          <div className="kit-panel" data-reveal>
            <h3>Third-party cost estimator</h3>
            <p>Indicative public prices. Paid directly to each provider.</p>
            <Opts name="Domain" list={kit.domain} value={dom} set={setDom} />
            <Opts name="Store" list={kit.store} value={store} set={setStore} />
            <Opts name="Shipping" list={kit.shipping} value={ship} set={setShip} />
            <div className="range-row">
              <div className="range-top"><label htmlFor="sales">Monthly online sales</label><output htmlFor="sales">{inr(sales)}</output></div>
              <input id="sales" type="range" min={10000} max={1000000} step={10000} value={sales} style={{ ["--p" as string]: `${pct}%` }} onChange={(e) => setSales(+e.target.value)} />
            </div>
            <div className="total" aria-live="polite">
              <div><small>Tools per month</small><b>{inr(monthly)}</b></div>
              <div><small>Year one (tools + domain)</small><b>{inr(yearOne)}</b></div>
              <div><small>Razorpay fees / month</small><b>{inr(rzp)}</b></div>
              <div><small>Razorpay setup + AMC</small><b>₹0</b></div>
              <p>Razorpay charges 2% on successful payments plus GST. Domain prices are approximate, from one registrar. Our management fee is separate. See plans below.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
