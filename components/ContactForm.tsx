"use client";
import { useEffect, useId, useState, type FormEvent } from "react";
import { plans, site } from "@/content/site";
import { Arrow, Check, Close, WhatsApp } from "./Icons";

// What people can tick. Kept short and in plain words.
export const needs = ["Branding", "Social media", "Ads", "Website", "Local SEO", "AI reels", "Online store (Sell and Grow)", "Not sure yet"];

type Field = "name" | "phone" | "email";
type Errs = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const SENT_KEY = "bz-enquiry-sent";

const check = {
  name: (v: string) => (v.trim().length < 2 ? "Please tell us your name." : ""),
  phone: (v: string) => {
    const d = v.replace(/\D/g, "");
    return d.length < 10 || d.length > 13 ? "Please enter a 10-digit mobile number." : "";
  },
  email: (v: string) => (v.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "That email doesn’t look right." : ""),
};

/**
 * The one enquiry form, used in the contact section and in the popup.
 * Sends straight to the BrandZen inbox through FormSubmit; nothing opens in a new window.
 */
export default function ContactForm({ compact = false, defaultNeeds = [], source = "Contact section", onSent }: {
  compact?: boolean;
  defaultNeeds?: string[];
  source?: string;
  onSent?: () => void;
}) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [vals, setVals] = useState({ name: "", phone: "", email: "", message: "" });
  const [picked, setPicked] = useState<string[]>(defaultNeeds);
  const [plan, setPlan] = useState("");
  const [errs, setErrs] = useState<Errs>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  // A pricing button ("Choose Growth") pre-fills the plan here.
  useEffect(() => {
    if (compact) return;
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-plan]");
      const p = a && plans.find((x) => x.id === a.dataset.plan);
      if (p) {
        setPlan(`Sell and Grow ${p.name} (₹${p.price.toLocaleString("en-IN")}/month)`);
        setPicked((s) => (s.includes(needs[6]) ? s : [...s.filter((x) => x !== "Not sure yet"), needs[6]]));
      }
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, [compact]);

  const set = (k: keyof typeof vals) => (e: { target: { value: string } }) => {
    const v = e.target.value;
    setVals((s) => ({ ...s, [k]: v }));
    if (k !== "message" && touched[k as Field]) setErrs((s) => ({ ...s, [k]: check[k as Field](v) }));
  };
  const blur = (k: Field) => () => {
    setTouched((s) => ({ ...s, [k]: true }));
    setErrs((s) => ({ ...s, [k]: check[k](vals[k]) }));
  };
  const toggle = (n: string) =>
    setPicked((s) => {
      if (n === "Not sure yet") return s.includes(n) ? [] : [n];
      const rest = s.filter((x) => x !== "Not sure yet");
      return rest.includes(n) ? rest.filter((x) => x !== n) : [...rest, n];
    });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const next: Errs = { name: check.name(vals.name), phone: check.phone(vals.phone), email: check.email(vals.email) };
    setErrs(next);
    setTouched({ name: true, phone: true, email: true });
    const first = (Object.keys(next) as Field[]).find((k) => next[k]);
    if (first) { form.querySelector<HTMLElement>(`[name=${first}]`)?.focus(); return; }

    const honey = (form.elements.namedItem("_honey") as HTMLInputElement | null)?.value;
    if (honey) { setStatus("sent"); return; } // a bot filled the hidden field

    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Name: vals.name.trim(),
          Phone: vals.phone.trim(),
          Email: vals.email.trim() || "Not given",
          "Interested in": [plan, ...picked].filter(Boolean).join(", ") || "Not said",
          Message: vals.message.trim() || "No message",
          "Sent from": `${source} · ${location.pathname}`,
          _subject: `New BrandZen enquiry from ${vals.name.trim()}`,
          _replyto: vals.email.trim() || undefined,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      // FormSubmit answers "needs Activation" until the inbox owner clicks the activation email once.
      const ok = res.ok && (String(data.success) === "true" || /activat/i.test(String(data.message ?? "")));
      if (!ok) throw new Error(String(data.message ?? res.status));
      setStatus("sent");
      try { localStorage.setItem(SENT_KEY, String(Date.now())); } catch {}
      onSent?.();
    } catch {
      setStatus("error");
    }
  };

  const wa = site.contact.whatsapp;
  const waText = encodeURIComponent(`Hi BrandZen, I’m ${vals.name || "interested"}. ${vals.message}`.trim());

  if (status === "sent") {
    return (
      <div className={`cform-done${compact ? " compact" : ""}`} role="status">
        <div className="tick"><Check /></div>
        <h3>Thank you{vals.name ? `, ${vals.name.trim().split(" ")[0]}` : ""}!</h3>
        <p>We’ve got your details. Someone from the team will call or WhatsApp you within one working day.</p>
        {!compact && <button type="button" className="link-btn" onClick={() => { setStatus("idle"); setVals({ name: "", phone: "", email: "", message: "" }); setPicked([]); setPlan(""); }}>Send another enquiry</button>}
      </div>
    );
  }

  const err = (k: Field) => (touched[k] && errs[k] ? errs[k] : "");

  return (
    <form className={`cform${compact ? " compact" : ""}`} onSubmit={submit} noValidate aria-busy={status === "sending"}>
      <div className="cf-row">
        <div className="fld" data-err={err("name") ? "" : undefined}>
          <label htmlFor={id("name")}>Your name</label>
          <input id={id("name")} name="name" autoComplete="name" placeholder="e.g. Rahul Sharma" value={vals.name} onChange={set("name")} onBlur={blur("name")} aria-invalid={!!err("name")} aria-describedby={err("name") ? id("e-name") : undefined} required />
          {err("name") && <span className="err" id={id("e-name")}>{err("name")}</span>}
        </div>
        <div className="fld" data-err={err("phone") ? "" : undefined}>
          <label htmlFor={id("phone")}>Phone / WhatsApp</label>
          <div className="cf-phone">
            <span aria-hidden>+91</span>
            <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="98765 43210" value={vals.phone} onChange={set("phone")} onBlur={blur("phone")} aria-invalid={!!err("phone")} aria-describedby={err("phone") ? id("e-phone") : undefined} required />
          </div>
          {err("phone") && <span className="err" id={id("e-phone")}>{err("phone")}</span>}
        </div>
      </div>

      {!compact && (
        <div className="fld" data-err={err("email") ? "" : undefined}>
          <label htmlFor={id("email")}>Email <span className="opt-tag">optional</span></label>
          <input id={id("email")} name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@business.com" value={vals.email} onChange={set("email")} onBlur={blur("email")} aria-invalid={!!err("email")} aria-describedby={err("email") ? id("e-email") : undefined} />
          {err("email") && <span className="err" id={id("e-email")}>{err("email")}</span>}
        </div>
      )}

      <fieldset className="fld">
        <legend>What can we help with? <span className="opt-tag">pick any</span></legend>
        {plan && (
          <span className="cf-plan">{plan}<button type="button" aria-label="Remove plan" onClick={() => setPlan("")}><Close /></button></span>
        )}
        <div className="cf-chips">
          {(compact ? needs.filter((n) => n !== "Local SEO") : needs).map((n) => (
            <label key={n} className="cf-chip">
              <input type="checkbox" checked={picked.includes(n)} onChange={() => toggle(n)} />
              <span>{picked.includes(n) && <Check />}{n}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="fld">
        <label htmlFor={id("msg")}>Anything else? <span className="opt-tag">optional</span></label>
        <textarea id={id("msg")} name="message" rows={compact ? 2 : 3} placeholder="Tell us about your business or goal, e.g. “We sell handmade candles and want more orders on Instagram.”" value={vals.message} onChange={set("message")} />
      </div>

      {/* hidden from people; bots fill it */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="sr" aria-hidden />

      <button className="btn cf-submit" type="submit" disabled={status === "sending"} data-magnetic>
        {status === "sending" ? <><span className="spin" aria-hidden /> Sending…</> : <>Get my free consultation <Arrow /></>}
      </button>

      {status === "error" && (
        <p className="cf-fail" role="alert">
          Sorry, that didn’t go through. Please try again{wa ? <>, or <a href={`https://wa.me/${wa}?text=${waText}`} target="_blank" rel="noopener"><WhatsApp /> message us on WhatsApp</a></> : null}.
        </p>
      )}
      <p className="cf-note">We reply within one working day. No spam, ever.</p>
    </form>
  );
}
