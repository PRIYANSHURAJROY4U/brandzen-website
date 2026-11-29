import Link from "next/link";
import { site } from "@/content/site";
import { Arrow, Check, WhatsApp } from "./Icons";

/** Pricing block for services priced per requirement (social media, AI reels). */
export default function QuoteBand({ service, points }: { service: string; points: string[] }) {
  const wa = site.contact.whatsapp;
  const msg = encodeURIComponent(`Hi SellandGrow, I'd like a quote for ${service}.`);
  return (
    <section className="section" aria-labelledby="quote-title">
      <div className="wrap quote">
        <div>
          <span className="kicker">Pricing</span>
          <h2 id="quote-title" data-reveal style={{ marginTop: 16 }}>Custom quote, <span className="serif lime">built around you.</span></h2>
          <p className="mute" data-reveal style={{ marginTop: 20, fontSize: 19, maxWidth: "44ch" }}>
            Every brand needs a different mix, so we price {service.toLowerCase()} on what you actually need. Tell us your goals and we’ll send a clear, fixed monthly quote.
          </p>
        </div>
        <div className="quote-card" data-reveal>
          <span className="field-label">Your quote depends on</span>
          <ul>{points.map((p) => <li key={p}><Check />{p}</li>)}</ul>
          <div className="hero-ctas" style={{ marginTop: 28 }}>
            {wa && <a className="btn" href={`https://wa.me/${wa}?text=${msg}`} target="_blank" rel="noopener" data-magnetic><WhatsApp /> Get a quote on WhatsApp</a>}
            <Link className="btn ghost" href="#contact">Send details <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
