"use client";
import { useEffect, useRef } from "react";

/**
 * Dynamic cursor: a dot that tracks exactly and a ring that trails with easing.
 * - Grows over links/buttons.
 * - Shows a label over anything with data-cursor="Label".
 * - Elements with data-magnetic are pulled toward the pointer.
 * Only runs on fine pointers and when motion is allowed.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = matchMedia("(pointer: fine)").matches;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || still) return;
    const r = ring.current!, d = dot.current!, l = label.current!;
    document.documentElement.classList.add("has-cursor");

    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0;
    let magnet: HTMLElement | null = null;

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      r.style.translate = `${rx}px ${ry}px`;
      d.style.translate = `${x}px ${y}px`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      r.classList.remove("hide"); d.classList.remove("hide");
      if (magnet) {
        const b = magnet.getBoundingClientRect();
        const mx = (x - (b.left + b.width / 2)) * 0.3;
        const my = (y - (b.top + b.height / 2)) * 0.3;
        magnet.style.transform = `translate(${mx}px, ${my}px)`;
      }
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const lab = t.closest<HTMLElement>("[data-cursor]");
      const link = t.closest("a, button, label, select, summary, [role=tab]");
      const mag = t.closest<HTMLElement>("[data-magnetic]");
      if (mag !== magnet) {
        if (magnet) magnet.style.transform = "";
        magnet = mag;
      }
      r.classList.toggle("is-label", !!lab);
      r.classList.toggle("is-link", !lab && !!link);
      l.textContent = lab?.dataset.cursor ?? "";
    };
    const down = () => r.classList.add("is-down");
    const up = () => r.classList.remove("is-down");
    const leave = () => { r.classList.add("hide"); d.classList.add("hide"); };

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerover", over, { passive: true });
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor hide" aria-hidden><span ref={label} /></div>
      <div ref={dot} className="cursor-dot hide" aria-hidden />
    </>
  );
}
