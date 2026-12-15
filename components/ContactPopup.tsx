"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import ContactForm from "./ContactForm";
import { Close } from "./Icons";

const DELAY = 20_000; // 20 seconds of browsing
const SEEN_KEY = "bz-popup-seen"; // once per visit (sessionStorage)
const SENT_KEY = "bz-enquiry-sent"; // never again after an enquiry (localStorage)

type Lenis = { stop: () => void; start: () => void };

export default function ContactPopup() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const path = usePathname();

  // Start the clock once per visit. The layout stays mounted across pages,
  // so this counts total browsing time, not time on one page.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY) || localStorage.getItem(SENT_KEY)) return;
    } catch {}
    const t = setTimeout(function tryOpen() {
      // Don't interrupt someone who is already filling in the contact form.
      const busy = document.activeElement?.closest("form") || document.querySelector("#contact:hover");
      const contact = document.getElementById("contact")?.getBoundingClientRect();
      const contactInView = contact && contact.top < innerHeight * 0.6 && contact.bottom > innerHeight * 0.4;
      if (busy || contactInView || document.querySelector(".mnav.open")) { setTimeout(tryOpen, 8000); return; }
      lastFocus.current = document.activeElement as HTMLElement;
      setOpen(true);
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
    }, DELAY);
    return () => clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  // Freeze the page behind, handle Esc and keep Tab inside the popup.
  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { lenis?: Lenis }).lenis;
    lenis?.stop();
    document.documentElement.classList.add("pop-open");
    const first = box.current?.querySelector<HTMLElement>("input, button");
    setTimeout(() => first?.focus({ preventScroll: true }), 350);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !box.current) return;
      const f = [...box.current.querySelectorAll<HTMLElement>("button, input, textarea, a[href]")].filter((x) => !x.hasAttribute("disabled") && x.tabIndex !== -1);
      if (!f.length) return;
      const [a, z] = [f[0], f[f.length - 1]];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    addEventListener("keydown", key);
    return () => {
      removeEventListener("keydown", key);
      lenis?.start();
      document.documentElement.classList.remove("pop-open");
    };
  }, [open, close]);

  // Changing page closes it.
  useEffect(() => { setOpen(false); }, [path]);

  // After a successful send, close by itself a few seconds later.
  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(close, 4500);
    return () => clearTimeout(t);
  }, [sent, close]);

  if (!open) return null;
  return (
    <div className="cpop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="cpop-card" ref={box} role="dialog" aria-modal="true" aria-labelledby="cpop-title" data-lenis-prevent>
        <button className="cpop-x" onClick={close} aria-label="Close" data-cursor="Close"><Close /></button>
        {!sent && (
          <header>
            <span className="kicker">Free consultation</span>
            <h2 id="cpop-title">Want more customers? <span className="serif sun">Let’s talk.</span></h2>
            <p>Leave your name and number. We’ll call you back with honest, free ideas for your brand.</p>
          </header>
        )}
        <ContactForm compact source="20-second popup" onSent={() => setSent(true)} />
        {!sent && <button type="button" className="cpop-later" onClick={close}>No thanks, I’m just looking</button>}
      </div>
    </div>
  );
}
