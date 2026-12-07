"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Chat, Heart, Send, Wand } from "../Icons";

const scenes = [
  { bg: "radial-gradient(circle at 30% 20%,#7a54aa,#0b0b10 70%)", obj: "linear-gradient(135deg,#ff7a2f,#ffb36b)", cap: "Stop scrolling." },
  { bg: "radial-gradient(circle at 70% 30%,#ff6b4a,#0b0b10 70%)", obj: "linear-gradient(135deg,#ffd23f,#ff6b4a)", cap: "Meet your new favourite." },
  { bg: "radial-gradient(circle at 40% 60%,#ffb36b,#0b0b10 70%)", obj: "linear-gradient(135deg,#7a54aa,#ff6b4a)", cap: "Made in India. Loved everywhere." },
  { bg: "radial-gradient(circle at 50% 40%,#ff7a2f,#0b0b10 70%)", obj: "linear-gradient(135deg,#fff,#ff7a2f)", cap: "Tap to shop →" },
];

export function ReelPhone() {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); return; }
    const id = setInterval(() => setI((x) => (x + 1) % scenes.length), 3000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="reel-phone" role="img" aria-label="Sample AI-generated product reel">
      {scenes.map((s, k) => (
        <div key={k} className={`scene${k === i ? " on" : ""}`} style={{ background: s.bg }}>
          <span className="obj" style={{ background: s.obj }} />
          <span className="cap">{s.cap}</span>
        </div>
      ))}
      <div className="reel-ui" aria-hidden>
        <div className="reel-bar">
          {scenes.map((_, k) => <i key={`${k}-${i}`} className={k < i ? "done" : k === i && !still ? "run" : k === i ? "done" : ""}><b /></i>)}
        </div>
        <div className="reel-side"><span><Heart />12K</span><span><Chat />340</span><span><Send />Share</span></div>
      </div>
    </div>
  );
}

type Board = { hook: string; lines: [string, string][]; frames: [string, string][] };

function build(product: string, audience: string, lang: string, vibe: string): Board {
  const p = product || "your product";
  const a = audience || "people who scroll fast";
  const hinglish = lang === "Hinglish";
  const hook = vibe === "Funny"
    ? (hinglish ? `Bhai, ${p} ke bina life? Possible hi nahi.` : `POV: you finally found ${p}.`)
    : vibe === "Premium"
      ? (hinglish ? `${p}. Quality jo dikhti hai.` : `${p}. Crafted for the few who notice.`)
      : (hinglish ? `Ruko! ${p} dekha kya?` : `Wait. Have you seen ${p} yet?`);
  return {
    hook,
    lines: [
      ["0–3s", hook],
      ["3–8s", hinglish ? `Made for ${a}. Ek baar try karo, farak dikhega.` : `Made for ${a}. One try and you’ll feel the difference.`],
      ["8–13s", hinglish ? "Close-up shots, real use, zero filter." : "Close-ups, real use, nothing faked."],
      ["13–15s", hinglish ? "Link bio mein. Aaj hi order karo." : "Link in bio. Order today."],
    ],
    frames: [["Hook", hook], ["Problem", `Life before ${p}`], ["Product", `${p} in action`], ["CTA", hinglish ? "Order karo →" : "Shop now →"]],
  };
}

export function Studio() {
  const [board, setBoard] = useState<Board | null>(null);
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const go = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) ?? "").trim();
    setBusy(true); setBoard(null);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setBoard(build(g("product"), g("audience"), g("lang"), g("vibe"))); setBusy(false); }, 900);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div className="studio">
      <form className="studio-in" onSubmit={go} data-reveal>
        <div>
          <span className="kicker">Try the storyboard demo</span>
          <h3 style={{ marginTop: 12 }}>Describe your product</h3>
        </div>
        <div className="fld"><label htmlFor="s-p">Product</label><input id="s-p" name="product" placeholder="e.g. handmade soy candles" maxLength={40} /></div>
        <div className="fld"><label htmlFor="s-a">Who is it for?</label><input id="s-a" name="audience" placeholder="e.g. working women in metros" maxLength={40} /></div>
        <fieldset className="seg"><legend>Language</legend><div className="opts">
          {["English", "Hinglish"].map((l, i) => <label className="opt" key={l}><input type="radio" name="lang" value={l} defaultChecked={i === 1} /><span>{l}</span></label>)}
        </div></fieldset>
        <fieldset className="seg"><legend>Vibe</legend><div className="opts">
          {["Energetic", "Funny", "Premium"].map((v, i) => <label className="opt" key={v}><input type="radio" name="vibe" value={v} defaultChecked={i === 0} /><span>{v}</span></label>)}
        </div></fieldset>
        <button className="btn" type="submit" disabled={busy} data-magnetic><Wand /> {busy ? "Writing…" : "Generate storyboard"}</button>
        <p className="disclaim">A quick in-browser demo of how we plan a reel. Real reels are scripted, generated and edited by our team.</p>
      </form>
      <div className="studio-out" aria-live="polite" data-reveal>
        {!board && !busy && <p className="mute">Your 15-second storyboard appears here: hook, script beats and four key frames.</p>}
        {busy && <p className="typing">Drafting hooks</p>}
        {board && (
          <div>
            <span className="kicker">15s reel · 9:16</span>
            <h3 style={{ marginTop: 12 }}>“{board.hook}”</h3>
            <ol className="script">{board.lines.map(([t, l], i) => <li key={t} style={{ animationDelay: `${i * 0.12}s` }}><span>{t}</span>{l}</li>)}</ol>
            <div className="board-frames">
              {board.frames.map(([k, v], i) => (
                <div className="frame" key={k} style={{ animationDelay: `${0.4 + i * 0.1}s`, background: ["linear-gradient(160deg,#7a54aa,#15151f)", "linear-gradient(160deg,#ff6b4a,#15151f)", "linear-gradient(160deg,#ffb36b,#15151f)", "linear-gradient(160deg,#ff7a2f33,#15151f)"][i] }}>
                  <em>{k}</em><span>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
