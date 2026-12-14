"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { Arrow } from "./Icons";
import Mark from "./Mark";

// Desktop: three links only. Social media and AI reels live under Services.
const links = [
  { href: "/#services", label: "Services", match: ["/social-media/", "/ai-reels/"] },
  { href: "/#method", label: "How we work", match: [] as string[] },
  { href: "/sellandgrow/", label: "Sell and Grow", match: ["/sellandgrow/"] },
];

// The mobile menu has room for every page.
const mlinks = [
  { href: "/#services", label: "Services" },
  { href: "/social-media/", label: "Social media" },
  { href: "/ai-reels/", label: "AI reels" },
  { href: "/sellandgrow/", label: "Sell and Grow" },
  { href: "/#method", label: "How we work" },
];

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="BrandZen home">
      <Mark className="logo-mark" />
      <span>Brand<em>Zen</em></span>
    </Link>
  );
}

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark"), []);

  const flip = (e: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("bz-theme", next); } catch {}
      setTheme(next);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    // the new theme spreads out from the button as a circle
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(.16,1,.3,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  const light = theme === "light";
  return (
    <button className="theme-btn" onClick={flip} aria-label={light ? "Switch to dark theme" : "Switch to light theme"} title={light ? "Dark theme" : "Light theme"} data-cursor={light ? "Dark" : "Light"}>
      {light ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      )}
    </button>
  );
}

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setHidden(y > 300 && y > last && !open);
      last = y;
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  return (
    <>
      <header className={`nav${hidden ? " hidden" : ""}`}>
        <Logo />
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={l.match.includes(path) ? "page" : undefined}>{l.label}</Link>
          ))}
        </nav>
        <div className="nav-end">
          <ThemeToggle />
          <Link href="/#contact" className="btn" data-magnetic>Let’s talk <Arrow /></Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </header>
      <nav id="mnav" className={`mnav${open ? " open" : ""}`} aria-label="Mobile">
        {mlinks.map((l, i) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {l.label}<small>0{i + 1}</small>
          </Link>
        ))}
        <Link href="/#contact" className="btn" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Get a free consultation <Arrow /></Link>
      </nav>
    </>
  );
}
