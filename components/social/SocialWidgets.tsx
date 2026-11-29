"use client";
import { useState } from "react";
import { social } from "@/content/site";
import { Chat, Heart, Send } from "../Icons";

const TYPES = {
  reel: { label: "Reel", color: "#c8ff2e" },
  post: { label: "Post", color: "#8b6cff" },
  story: { label: "Story", color: "#ff6b4a" },
  boost: { label: "Boost", color: "#2bb8ff" },
  collab: { label: "Creator collab", color: "#ffd23f" },
} as const;
type T = keyof typeof TYPES;

// A sample 4-week calendar: what a typical month of posting looks like.
const plan: Record<number, { t: T; what: string }[]> = {
  1: [{ t: "post", what: "Brand intro carousel" }], 2: [{ t: "story", what: "Behind the scenes" }],
  3: [{ t: "reel", what: "Product hook reel" }, { t: "boost", what: "Boost to lookalikes" }],
  5: [{ t: "post", what: "Customer review" }], 6: [{ t: "collab", what: "Micro-creator unboxing" }],
  8: [{ t: "reel", what: "How-to-use reel" }], 9: [{ t: "story", what: "Poll: pick the next colour" }],
  10: [{ t: "post", what: "Offer announcement" }, { t: "boost", what: "Boost offer post" }],
  12: [{ t: "reel", what: "Trend remix" }], 13: [{ t: "collab", what: "Creator review reel" }],
  15: [{ t: "post", what: "Founder story" }], 16: [{ t: "story", what: "Q&A stickers" }],
  17: [{ t: "reel", what: "Before / after reel" }, { t: "boost", what: "Retarget engagers" }],
  19: [{ t: "post", what: "UGC repost" }], 20: [{ t: "collab", what: "Giveaway with creator" }],
  22: [{ t: "reel", what: "Bestseller countdown" }], 23: [{ t: "story", what: "Countdown sticker" }],
  24: [{ t: "post", what: "Monthly recap" }, { t: "boost", what: "Boost top reel" }],
  26: [{ t: "reel", what: "Customer reaction reel" }], 27: [{ t: "post", what: "Next month teaser" }],
};

export function Calendar() {
  const [day, setDay] = useState(3);
  const [filter, setFilter] = useState<T | "all">("all");
  const items = plan[day] ?? [];
  const dows = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const counts = Object.values(plan).flat().reduce<Record<string, number>>((a, x) => ((a[x.t] = (a[x.t] ?? 0) + 1), a), {});

  return (
    <div className="cal" data-reveal>
      <div className="cal-top">
        <h3>A month with us <span className="mute" style={{ fontSize: 16, fontWeight: 500 }}>· sample calendar</span></h3>
        <div className="tier-tabs" role="group" aria-label="Filter by content type" style={{ margin: 0 }}>
          <button aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All</button>
          {(Object.keys(TYPES) as T[]).map((k) => (
            <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{TYPES[k].label} · {counts[k]}</button>
          ))}
        </div>
      </div>
      <div className="cal-grid">
        {dows.map((d) => <span className="dow" key={d} aria-hidden>{d}</span>)}
        {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => {
          const list = (plan[d] ?? []).filter((x) => filter === "all" || x.t === filter);
          return (
            <button key={d} className="day" aria-pressed={d === day} onClick={() => setDay(d)} aria-label={`Day ${d}: ${list.length ? list.map((x) => TYPES[x.t].label).join(", ") : "rest day"}`} style={{ opacity: list.length || filter === "all" ? 1 : 0.35 }}>
              {d}
              <span className="dots" aria-hidden>{list.map((x, i) => <i key={i} style={{ background: TYPES[x.t].color }} />)}</span>
            </button>
          );
        })}
      </div>
      <div className="cal-detail" aria-live="polite">
        <b>Day {day}</b>
        {items.length ? (
          <ul>{items.map((x) => <li key={x.what}><i style={{ background: TYPES[x.t].color }} />{TYPES[x.t].label}: {x.what}</li>)}</ul>
        ) : <p className="mute" style={{ marginTop: 6 }}>Rest day. We watch comments, DMs and what’s trending.</p>}
      </div>
    </div>
  );
}

export function Tiers() {
  const [i, setI] = useState(1);
  const t = social.tiers[i];
  return (
    <div className="tiers">
      <div className="tier-viz" aria-hidden data-reveal>
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="circle" style={{ width: 140 + k * 80, height: 140 + k * 80, borderColor: k <= i ? "rgba(255,107,74,.6)" : undefined, background: k <= i ? "rgba(255,107,74,.05)" : undefined }} />
        ))}
        <span className="core" style={{ transform: `scale(${1 + i * 0.12})` }}>{t.name}</span>
      </div>
      <div className="tier-info" data-reveal>
        <div className="tier-tabs" role="tablist" aria-label="Influencer tiers">
          {social.tiers.map((x, k) => (
            <button key={x.name} role="tab" aria-selected={k === i} aria-controls="tier-panel" onClick={() => setI(k)}>{x.name}</button>
          ))}
        </div>
        <div id="tier-panel" role="tabpanel" aria-live="polite" key={i} className="result">
          <span className="kicker">Creator tier</span>
          <div className="range">{t.range}</div>
          <p className="mute" style={{ fontSize: 18 }}>{t.best}</p>
          <p style={{ marginTop: 18, fontSize: 15 }}>We shortlist creators, check engagement quality, write the brief, manage content approvals and track the sales each one brings in.</p>
        </div>
      </div>
    </div>
  );
}

const posts = [
  { bg: "linear-gradient(135deg,#ff6b4a,#8b6cff)", t: "New drop. Only 50 pieces.", l: "2.1K", c: "184" },
  { bg: "linear-gradient(135deg,#c8ff2e,#2bb8ff)", t: "How to style it 3 ways", l: "4.8K", c: "312" },
  { bg: "linear-gradient(135deg,#ffd23f,#ff6b4a)", t: "Real reviews, real buyers", l: "1.6K", c: "97" },
  { bg: "linear-gradient(135deg,#8b6cff,#15151f)", t: "Behind the brand", l: "3.3K", c: "205" },
];

export function FeedPhone() {
  const list = [...posts, ...posts];
  return (
    <div className="feed-phone" aria-hidden>
      <div className="feed">
        {list.map((p, i) => (
          <div className="post" key={i}>
            <div className="ph" style={{ background: p.bg }}>{p.t}</div>
            <div className="meta"><span><Heart width={14} style={{ display: "inline" }} /> <b>{p.l}</b></span><span><Chat width={14} style={{ display: "inline" }} /> <b>{p.c}</b></span><span><Send width={14} style={{ display: "inline" }} /></span></div>
          </div>
        ))}
      </div>
    </div>
  );
}
