"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Words light up from faint to full as the paragraph scrolls through the viewport.
 * Scroll progress goes into --p; each word's opacity is derived from it in CSS (.scrub-word).
 * Server-rendered at --p: 1, so without JS (or with reduced motion) the text is simply shown.
 */
export function ScrubText({ id, lead, rest, className = "" }: { id?: string; lead: string; rest: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      // 0 when the top enters at 85% of the viewport, 1 once the paragraph has risen to ~35%.
      const p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.5);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const leadWords = lead.split(" ");
  const restWords = rest.split(" ");
  const total = leadWords.length + restWords.length;
  const word = (w: string, i: number) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="scrub-word" style={{ "--i": i } as CSSProperties}>
        {w}
      </span>
    </span>
  );

  return (
    <p id={id} ref={ref} className={className} style={{ "--p": 1, "--n": total } as CSSProperties}>
      {leadWords.map(word)} <span className="text-mute">{restWords.map((w, i) => word(w, leadWords.length + i))}</span>
    </p>
  );
}
