import { decks } from "@/content/site";
import { Arrow } from "../Icons";

// Files live in public/decks (built by brandzen/pitch-decks). Public files need the base path by hand.
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Decks() {
  return (
    <section className="section" id="decks" aria-labelledby="decks-title">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">Pitch decks</span><h2 id="decks-title" data-reveal>Plans for <span className="serif sun">your</span> industry.</h2></div>
          <p data-reveal>See exactly what we would do for a business like yours. Open any deck, no sign-up needed.</p>
        </div>
        <div className="decks" data-stagger>
          {decks.map((d) => (
            <a key={d.slug} className="deck" href={`${base}/decks/${d.slug}.pdf`} target="_blank" rel="noopener" data-cursor="Open" data-reveal>
              <span className="deck-img"><img src={`${base}/decks/${d.slug}.jpg`} alt={`${d.title} pitch deck cover`} loading="lazy" width={960} height={540} /></span>
              <span className="deck-meta">
                <b>{d.title}</b>
                <small>{d.blurb}</small>
                <span className="deck-foot"><em>{d.slides} slides · PDF</em><i><Arrow /></i></span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
