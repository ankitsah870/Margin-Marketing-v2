"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Eases its content in when it scrolls into view (styles: .reveal-* in globals.css).
 * Content is only hidden after JS runs and only if it starts below the fold, so it
 * never disappears without JavaScript and never flashes what's already on screen.
 */
export function Reveal({ children, inset = "6%" }: { children: ReactNode; inset?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.9) return;

    el.classList.add("reveal-armed");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("reveal-in");
        io.disconnect();
      },
      // inset: how far up from the bottom edge the content must rise before it reveals (a list lower in a tall section waits for more).
      { rootMargin: `0px 0px -${inset} 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inset]);

  return <div ref={ref}>{children}</div>;
}
