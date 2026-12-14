import type { Metadata } from "next";
import Link from "next/link";
import { social } from "@/content/site";
import { Calendar, FeedPhone, Tiers } from "@/components/social/SocialWidgets";
import { Contact } from "@/components/home/Closing";
import { Arrow } from "@/components/Icons";
import QuoteBand from "@/components/QuoteBand";

export const metadata: Metadata = {
  alternates: { canonical: "/social-media/" },
  title: "Social media & influencer marketing",
  description: "Content calendars, daily posting, paid boosts and influencer campaigns for Indian brands. Social media management by BrandZen.",
};

export default function Social() {
  return (
    <>
      <section className="sub-hero">
        <div className="hero-bg" aria-hidden><div className="gridlines" /><div className="blob b1" style={{ background: "radial-gradient(circle,#ff6b4a,transparent 65%)" }} /><div className="blob b2" /></div>
        <div>
          <span className="kicker">Social media only</span>
          <h1>Your feed, <span className="serif" style={{ color: "var(--coral)" }}>always on.</span></h1>
          <p className="hero-lead">Just need social handled? We plan, post, boost and bring in creators, so your brand shows up every day without you living on Instagram.</p>
          <div className="hero-ctas">
            <Link href="#contact" className="btn" data-magnetic>Get a social plan <Arrow /></Link>
            <Link href="#calendar" className="btn ghost" data-magnetic>See a sample month</Link>
          </div>
        </div>
        <FeedPhone />
      </section>

      <section className="section" aria-labelledby="svc-title">
        <div className="wrap">
          <div className="head">
            <div><span className="kicker">What’s included</span><h2 id="svc-title" data-reveal>Everything social, <span className="serif sun">one team.</span></h2></div>
            <p data-reveal>Pick the full set or just the parts you need. We’ll shape the retainer around your goals and budget.</p>
          </div>
          <div className="grid3" data-stagger>
            {social.services.map((s, i) => (
              <article className="svc" key={s.t} data-reveal>
                <span className="num">0{i + 1}</span>
                <div><h3>{s.t}</h3><p>{s.d}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="calendar" aria-label="Sample content calendar">
        <div className="wrap"><Calendar /></div>
      </section>

      <section className="section" aria-labelledby="inf-title">
        <div className="wrap">
          <div className="head">
            <div><span className="kicker">Influencer marketing</span><h2 id="inf-title" data-reveal>The right creator <span className="serif sun">beats</span> the biggest one.</h2></div>
            <p data-reveal>Tap a tier to see where it fits. Most D2C brands win with a mix of nano and micro creators.</p>
          </div>
          <Tiers />
        </div>
      </section>

      <QuoteBand service="Social media & influencer marketing" points={["Platforms and posts per month", "Reels and shoots needed", "Boosting budget and targeting", "Number and tier of creators", "Community management hours"]} />

      <Contact heading="Let’s get your feed moving." defaultService="Social media & influencer marketing" />
    </>
  );
}
