"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { plans, site } from "@/content/site";
import { Arrow, Briefcase, Cap, Chat, Check, Heart, Plus, Target, Users } from "../Icons";

export function Segments() {
  return (
    <section className="section" id="segments" aria-labelledby="seg-title">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">Inside BrandZen</span><h2 id="seg-title" data-reveal>Specialist teams, <span className="serif sun">one roof.</span></h2></div>
          <p data-reveal>Three focused teams you can hire on their own, or together as one growth partner.</p>
        </div>
        <div className="segs three" data-stagger>
          <Link href="/sellandgrow/" className="segcard s0" data-cursor="Explore" data-reveal>
            <div className="seg-art" aria-hidden>
              <div className="mini-board">
                <small>Online sales · sample</small>
                <b>▲ Profit first</b>
                <div className="mini-bars">{[30, 40, 36, 52, 48, 62, 70, 84].map((h, i) => <i key={i} style={{ ["--h" as string]: `${h}%` }} />)}</div>
              </div>
            </div>
            <div className="tags"><span>E-commerce</span><span>From ₹4,999/mo</span></div>
            <h3>Sell and Grow</h3>
            <p>Our e-commerce arm. Store launch, profit-first ads, RTO control and retention for online sellers.</p>
            <span className="btn">Explore Sell and Grow <Arrow /></span>
          </Link>
          <Link href="/social-media/" className="segcard s1" data-cursor="Explore" data-reveal>
            <div className="seg-art" aria-hidden>
              <div className="bubbles"><span><Heart /> 2.4K</span><span><Chat /> 186</span><span>@creator collab</span></div>
            </div>
            <div className="tags"><span>Posting</span><span>Boosting</span><span>Influencers</span></div>
            <h3>Social media</h3>
            <p>A content calendar, daily posting, paid boosts and creator campaigns, run for you every month.</p>
            <span className="btn">Explore social <Arrow /></span>
          </Link>
          <Link href="/ai-reels/" className="segcard s2" data-cursor="Watch" data-reveal>
            <div className="seg-art" aria-hidden>
              <div className="phone"><div className="scr" style={{ background: "linear-gradient(160deg,#ff7a2f,#2a1d3a)" }} /></div>
            </div>
            <div className="tags"><span>Product reels</span><span>Hinglish voiceover</span></div>
            <h3>AI reels</h3>
            <p>Scroll-stopping reels for your products, made with AI and directed by people.</p>
            <span className="btn">See AI reels <Arrow /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Team() {
  const creds = [
    { i: <Cap />, t: "Tier-1 college alumni", d: "Our team studied at some of India’s top colleges." },
    { i: <Briefcase />, t: "Hands-on experience", d: "Years of running brands, ads, stores and content." },
    { i: <Target />, t: "Business-first thinking", d: "We read P&Ls and lead quality, not just likes." },
    { i: <Users />, t: "Small, senior team", d: "The people you meet are the people who do the work." },
  ];
  return (
    <section className="section light" aria-labelledby="team-title">
      <div className="wrap team">
        <div>
          <span className="kicker">Who you work with</span>
          <h2 id="team-title" data-reveal style={{ marginTop: 16 }}>Calm minds. <span className="serif sun">Sharp</span> work.</h2>
          <p className="team-lead" data-reveal>BrandZen is run by people from India’s tier-1 colleges with solid experience in branding, marketing and e-commerce. Senior thinking, without the big-agency overhead or noise.</p>
        </div>
        <div className="creds" data-stagger>
          {creds.map((c) => (
            <div className="cred" key={c.t} data-reveal><span className="ico">{c.i}</span><div><b>{c.t}</b><span>{c.d}</span></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="head"><div><span className="kicker">FAQ</span><h2 id="faq-title" data-reveal>Straight <span className="serif sun">answers.</span></h2></div></div>
        <div className="faq" data-stagger>
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} data-reveal>
              <summary>{f.q}<i><Plus /></i></summary>
              <p className="ans">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

type Errs = Partial<Record<"name" | "phone" | "message", string>>;

export function Contact({ heading = "Let’s grow your brand.", defaultService = "" }: { heading?: string; defaultService?: string }) {
  const [service, setService] = useState(defaultService);
  const [errs, setErrs] = useState<Errs>({});
  const [sent, setSent] = useState(false);

  // Any [data-plan] link on the page preselects the plan here.
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-plan]");
      const p = a && plans.find((x) => x.id === a.dataset.plan);
      if (p) setService(`Sell and Grow ${p.name}`);
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const next: Errs = {};
    if (!get("name")) next.name = "Please tell us your name.";
    if (!/^[+\d][\d\s-]{8,}$/.test(get("phone"))) next.phone = "Enter a valid phone number, e.g. 98765 43210.";
    if (!get("message")) next.message = "A line about your business helps us prepare.";
    setErrs(next);
    if (Object.keys(next).length) {
      (e.currentTarget.querySelector(`[name=${Object.keys(next)[0]}]`) as HTMLElement)?.focus();
      return;
    }
    const text = [`Name: ${get("name")}`, `Phone: ${get("phone")}`, get("brand") && `Brand: ${get("brand")}`, get("site") && `Website: ${get("site")}`, get("service") && `Interested in: ${get("service")}`, "", get("message")].filter((x) => x !== "" && x !== undefined).join("\n");
    const { whatsapp, email } = site.contact;
    // TODO: swap for a form endpoint / CRM API when available.
    if (whatsapp) window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else if (email) window.location.href = `mailto:${email}?subject=${encodeURIComponent("BrandZen audit request")}&body=${encodeURIComponent(text)}`;
    setSent(true);
  };

  const fld = (k: keyof Errs) => ({ "data-err": errs[k] ? "" : undefined } as Record<string, string | undefined>);

  return (
    <section className="cta" id="contact" aria-labelledby="cta-title">
      <div>
        <span className="kicker">Free brand audit</span>
        <h2 id="cta-title" style={{ marginTop: 16 }}>{heading}</h2>
        <p>Tell us about your business. We’ll look at your brand, ads and online presence, and come back with three things to fix first. Free, no strings.</p>
        <ul className="cta-list">
          <li><Check /> Reply within one working day</li>
          <li><Check /> A real person from the team, not a bot</li>
          <li><Check /> Honest advice, even if it’s “not yet”</li>
        </ul>
      </div>
      <form className="form" onSubmit={submit} noValidate>
        {sent ? (
          <div className="form-ok" role="status">
            <div className="tick"><Check /></div>
            <h3>Thanks, we’ve got it.</h3>
            <p className="mute" style={{ marginTop: 8 }}>Your message is ready to send in the window that opened. We’ll get back within one working day.</p>
            <button type="button" className="link-btn" style={{ marginTop: 16 }} onClick={() => setSent(false)}>Send another</button>
          </div>
        ) : (
          <>
            <div className="fld" {...fld("name")}>
              <label htmlFor="f-name">Your name *</label>
              <input id="f-name" name="name" autoComplete="name" aria-invalid={!!errs.name} aria-describedby={errs.name ? "e-name" : undefined} />
              {errs.name && <span className="err" id="e-name">{errs.name}</span>}
            </div>
            <div className="fld" {...fld("phone")}>
              <label htmlFor="f-phone">Phone / WhatsApp *</label>
              <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errs.phone} aria-describedby={errs.phone ? "e-phone" : undefined} />
              {errs.phone && <span className="err" id="e-phone">{errs.phone}</span>}
            </div>
            <div className="fld"><label htmlFor="f-brand">Brand name</label><input id="f-brand" name="brand" autoComplete="organization" /></div>
            <div className="fld"><label htmlFor="f-site">Website or Instagram</label><input id="f-site" name="site" autoComplete="url" /></div>
            <div className="fld full">
              <label htmlFor="f-svc">What do you need?</label>
              <select id="f-svc" name="service" value={service} onChange={(e) => setService(e.target.value)}>
                <option value="">Not sure yet</option>
                <optgroup label="BrandZen">
                  <option>Brand identity</option>
                  <option>Social media &amp; influencer marketing</option>
                  <option>Performance ads (Meta / Google)</option>
                  <option>Local SEO</option>
                  <option>Website</option>
                  <option>AI reel generation</option>
                </optgroup>
                <optgroup label="Sell and Grow (e-commerce)">
                  {plans.map((p) => <option key={p.id}>Sell and Grow {p.name}</option>)}
                  <option>Store launch kit</option>
                </optgroup>
              </select>
            </div>
            <div className="fld full" {...fld("message")}>
              <label htmlFor="f-msg">What does your business do, and what’s the main goal? *</label>
              <textarea id="f-msg" name="message" rows={3} aria-invalid={!!errs.message} aria-describedby={errs.message ? "e-msg" : undefined} />
              {errs.message && <span className="err" id="e-msg">{errs.message}</span>}
            </div>
            <div className="full"><button className="btn" type="submit" data-magnetic>Get my free audit <Arrow /></button></div>
          </>
        )}
      </form>
    </section>
  );
}
