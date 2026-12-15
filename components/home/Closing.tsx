"use client";
import Link from "next/link";
import ContactForm from "../ContactForm";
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

export function Contact({ heading = "Let’s grow your brand.", defaultNeeds = [] }: { heading?: string; defaultNeeds?: string[] }) {
  return (
    <section className="cta" id="contact" aria-labelledby="cta-title">
      <div>
        <span className="kicker">Free consultation</span>
        <h2 id="cta-title" style={{ marginTop: 16 }}>{heading}</h2>
        <p>Share a few details and we’ll call you back with honest ideas for your brand. Free, no strings attached.</p>
        <ul className="cta-list">
          <li><Check /> Reply within one working day</li>
          <li><Check /> A real person from the team, not a bot</li>
          <li><Check /> Honest advice, even if it’s “not yet”</li>
        </ul>
      </div>
      <div className="form">
        <ContactForm defaultNeeds={defaultNeeds} source="Contact section" />
      </div>
    </section>
  );
}
