import type { Metadata } from "next";
import Link from "next/link";
import { aiReels } from "@/content/site";
import { ReelPhone, Studio } from "@/components/reels/ReelWidgets";
import { Contact } from "@/components/home/Closing";
import { Arrow } from "@/components/Icons";
import QuoteBand from "@/components/QuoteBand";

export const metadata: Metadata = {
  alternates: { canonical: "/ai-reels/" },
  title: "AI reel generation",
  description: "AI-generated product reels, explainers and UGC-style ads in English, Hindi and Hinglish. Scripted and directed by the BrandZen team.",
};

export default function AiReels() {
  return (
    <>
      <section className="sub-hero">
        <div className="hero-bg" aria-hidden><div className="gridlines" /><div className="blob b1" /><div className="blob b2" /></div>
        <div>
          <span className="kicker">AI reel generation</span>
          <h1>Reels that <span className="serif sun">stop thumbs.</span></h1>
          <p className="hero-lead">Product reels, explainers and ad creatives made with AI, scripted and directed by humans. More content, faster, without a full shoot every time.</p>
          <div className="hero-ctas">
            <Link href="#studio" className="btn" data-magnetic>Try the demo <Arrow /></Link>
            <Link href="#contact" className="btn ghost" data-magnetic>Order reels</Link>
          </div>
        </div>
        <ReelPhone />
      </section>

      <section className="section" aria-labelledby="fmt-title">
        <div className="wrap">
          <div className="head">
            <div><span className="kicker">Formats</span><h2 id="fmt-title" data-reveal>One product. <span className="serif sun">Endless</span> reels.</h2></div>
            <p data-reveal>Every reel is built for the first three seconds and exported for organic posts and ads.</p>
          </div>
          <div className="grid3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }} data-stagger>
            {aiReels.formats.map((f, i) => (
              <article className="svc" key={f.t} data-reveal><span className="num">0{i + 1}</span><div><h3>{f.t}</h3><p>{f.d}</p></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="studio" aria-label="Storyboard demo">
        <div className="wrap"><Studio /></div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <div className="head"><div><span className="kicker">How it works</span><h2 id="how-title" data-reveal>Brief to <span className="serif sun">posted.</span></h2></div></div>
          <div className="steps4" data-stagger>
            {aiReels.steps.map((s) => <div className="step" key={s.t} data-reveal><h3>{s.t}</h3><p>{s.d}</p></div>)}
          </div>
        </div>
      </section>

      <QuoteBand service="AI reel generation" points={["Number of reels per month", "Reel length and format", "Voiceover language (English, Hindi, Hinglish)", "Ad versions and cut-downs", "Turnaround time"]} />

      <Contact heading="Let’s make your first reel." defaultService="AI reel generation" />
    </>
  );
}
