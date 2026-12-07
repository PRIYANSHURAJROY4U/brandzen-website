"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Arrow } from "./Icons";
import Mark from "./Mark";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/sellandgrow/", label: "SellandGrow" },
  { href: "/social-media/", label: "Social media" },
  { href: "/ai-reels/", label: "AI reels" },
];

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="BrandZen home">
      <Mark className="logo-mark" />
      <span>Brand<em>Zen</em></span>
    </Link>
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
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link>
          ))}
        </nav>
        <Link href="/#contact" className="btn" data-magnetic>Start a project <Arrow /></Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </header>
      <nav id="mnav" className={`mnav${open ? " open" : ""}`} aria-label="Mobile">
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {l.label}<small>0{i + 1}</small>
          </Link>
        ))}
        <Link href="/#contact" className="btn" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Start a project <Arrow /></Link>
      </nav>
    </>
  );
}
