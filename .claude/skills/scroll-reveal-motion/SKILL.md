---
name: scroll-reveal-motion
description: Calm, premium scroll and load animation system for marketing sites (React/Next.js + CSS, no animation library). Use when building or polishing a landing page and the user asks for "animations", "scroll animation", "reveal on scroll", "make it feel premium/alive", or wants the Margin site's motion reused. Covers section reveals, word-mask headlines, staggered lists, image clip reveals, side slide-ins, grow-in cards, hero load sequence, scroll-scrubbed text, pin/note pop-ins, hover lifts and reduced motion.
---

# Scroll reveal motion

A small motion system first built for the Margin marketing site (v1, then reused in v2). One client component plus a block of CSS. No GSAP, no Framer Motion. Everything runs on `transform`, `opacity` and `clip-path`, so it stays at 60fps.

## Principles (why it feels premium, not busy)

1. **Sections only fade; their contents carry the movement.** The section wrapper goes from opacity 0 to 1. The headline words, cards and images inside it do the moving.
2. **One easing family.** Use `cubic-bezier(0.2, 0.75, 0.15, 1)` (a soft expo-out) for nearly everything, and `cubic-bezier(0.16, 1, 0.3, 1)` for slower settles. Never `linear`, and never plain `ease` for transforms.
3. **Small distances.** Rises are 16px, slide-ins 32px, grow-ins scale 0.97, image zooms 1.06. Durations are 0.5 to 0.9s; only the hero image settle runs 1.8s.
4. **Stagger, never all at once.** Words go 30ms apart (50ms in the hero) and list items 70ms apart, capped at 350ms.
5. **Never hide content by default.** Content is hidden only after JS runs, and only if it starts below the fold. Without JS, or with reduced motion, everything just shows. Nothing already on screen flashes.
6. **Motion on load happens once, in the hero.** Everywhere else, motion responds to scroll or hover.
7. **Respect `prefers-reduced-motion`** both in JS (skip arming) and in CSS (cut every duration to 1ms).

## Process

1. Wrap each page section's content in `<Reveal>`. The easiest way is a shared `Section`/`Band` component that does it for every section.
2. Inside a section, add the class that matches each element's role (see the table).
3. Build the hero by hand with `.hero-words`, `.hero-rise` and `--d` delays: eyebrow at 0ms, headline words from 120ms, body around 500ms, actions around 700ms, then decorative pins and notes at 1000 to 1500ms.
4. Use at most one "signature" moment per page, such as a scroll-scrubbed statement or a pin dropping onto the headline.
5. Check the page with reduced motion on, and with JS disabled.

| Class / tool | Use it on | What it does |
|---|---|---|
| `<Reveal>` | every section's content | arms the reveal below the fold and adds `.reveal-in` when it scrolls into view |
| `maskWords()` + `.word` | h2 headlines | each word slides up from behind a mask |
| `.stagger` | a list or grid container | its children rise one after another |
| `.clip-reveal` | image frames | frame opens from a smaller inset while the image zooms out |
| `.slide-l` / `.slide-r` | a pair of opposing cards (us vs. them, team vs. client) | they slide in from opposite sides |
| `.grow-in` | one big feature card or demo panel | scales from 0.97 and fades in |
| `.track-fill` | a progress line (`origin-left`) | fills left to right after the reveal |
| `.hero-words` | the h1 | word-mask animation on load (not scroll) |
| `.hero-rise` + `[--d:500ms]` | hero eyebrow, body, buttons | rise on load with a delay |
| `.hero-settle` | the hero background image | settles from scale 1.08 |
| `animate-pin-drop` / `animate-note-in` | comment pins, popovers, swapped tab content (give it a `key` so it re-runs) | small pop-in |
| `<ScrubText>` | one large statement paragraph | words brighten as you scroll through it |
| hover lift | interactive cards | `transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(17,17,17,0.25)]` |
| arrow rotate | circular arrow buttons | `transition-transform group-hover:rotate-45` |
| image hover zoom | photo cards | `transition-transform duration-700 ease-out group-hover:scale-[1.04]` |

## Code

### `components/Reveal.tsx`

```tsx
"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Eases its content in when it scrolls into view. Hidden only after JS, only below the fold. */
export function Reveal({ children }: { children: ReactNode }) {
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
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{children}</div>;
}
```

### Word masks for headlines

```tsx
import type { CSSProperties, ReactNode } from "react";

/** Splits a string into masked words; returns the nodes and the next word index (for a two-tone headline). */
export function maskWords(node: ReactNode, start: number): [ReactNode, number] {
  if (typeof node !== "string") return [node, start];
  const parts = node.split(" ");
  const out = parts.map((w, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="word">
        <span style={{ "--i": start + i } as CSSProperties}>{w}</span>
      </span>
    </span>
  ));
  return [out, start + parts.length];
}
// Usage: const [a, n] = maskWords(lead, 0); const [b] = maskWords(rest, n);
// <h2>{a} <span className="text-gray-500">{b}</span></h2>   (add className="hero-words" on the h1)
```

### `components/ScrubText.tsx` (signature statement)

```tsx
"use client";
import { useEffect, useRef, type CSSProperties } from "react";

/** Words go from faint to full as the paragraph scrolls through the viewport. Renders fully lit without JS. */
export function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.5);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} style={{ "--p": 1, "--n": words.length } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i}>{i > 0 && " "}<span className="scrub-word" style={{ "--i": i } as CSSProperties}>{w}</span></span>
      ))}
    </p>
  );
}
```

### CSS (Tailwind v4 `globals.css`; plain CSS works too, just drop the `@layer`/`@theme` wrappers)

```css
@theme {
  --animate-pin-drop: pin-drop 420ms cubic-bezier(0.2, 0.9, 0.3, 1.3) backwards;
  --animate-note-in: note-in 380ms ease-out backwards;
  @keyframes pin-drop { from { opacity: 0; transform: translateY(-10px) scale(0.4); } }
  @keyframes note-in { from { opacity: 0; transform: translateY(8px); } }
}

@layer components {
  .reveal-armed { opacity: 0; transition: opacity 0.5s ease; }
  .reveal-armed.reveal-in { opacity: 1; }

  .reveal-armed .stagger > * {
    opacity: 0; transform: translateY(16px);
    transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  }
  .reveal-in .stagger > * { opacity: 1; transform: none; }
  .reveal-in .stagger > :nth-child(2) { transition-delay: 70ms; }
  .reveal-in .stagger > :nth-child(3) { transition-delay: 140ms; }
  .reveal-in .stagger > :nth-child(4) { transition-delay: 210ms; }
  .reveal-in .stagger > :nth-child(5) { transition-delay: 280ms; }
  .reveal-in .stagger > :nth-child(n + 6) { transition-delay: 350ms; }

  .word { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
  .word > span { display: inline-block; }
  .reveal-armed .word > span {
    transform: translateY(110%);
    transition: transform 0.7s cubic-bezier(0.2, 0.75, 0.15, 1);
    transition-delay: calc(var(--i, 0) * 30ms);
  }
  .reveal-in .word > span { transform: none; }

  .hero-words .word > span {
    animation: word-up 0.8s cubic-bezier(0.2, 0.75, 0.15, 1) backwards;
    animation-delay: calc(var(--i, 0) * 50ms + 120ms);
  }
  .hero-rise { animation: rise 0.8s cubic-bezier(0.2, 0.75, 0.15, 1) backwards; animation-delay: var(--d, 0ms); }

  .scrub-word { opacity: clamp(0.25, calc(var(--p, 1) * (var(--n) + 8) - var(--i)), 1); transition: opacity 0.25s linear; }

  .reveal-armed .clip-reveal { clip-path: inset(4% 3% round 24px); transition: clip-path 0.9s cubic-bezier(0.2, 0.75, 0.15, 1) 0.1s; }
  .reveal-armed .clip-reveal img { transform: scale(1.06); transition: transform 1.1s cubic-bezier(0.2, 0.75, 0.15, 1); }
  .reveal-in .clip-reveal { clip-path: inset(0 round 24px); }
  .reveal-in .clip-reveal img { transform: none; }

  .reveal-armed .slide-l, .reveal-armed .slide-r {
    opacity: 0;
    transition: opacity 0.6s ease 0.15s, transform 0.8s cubic-bezier(0.2, 0.75, 0.15, 1) 0.15s;
  }
  .reveal-armed .slide-l { transform: translateX(-32px); }
  .reveal-armed .slide-r { transform: translateX(32px); }
  .reveal-in .slide-l, .reveal-in .slide-r { opacity: 1; transform: none; }

  .reveal-armed .grow-in {
    transform: scale(0.97); opacity: 0;
    transition: transform 0.9s cubic-bezier(0.2, 0.75, 0.15, 1) 0.1s, opacity 0.6s ease 0.1s;
  }
  .reveal-in .grow-in { transform: none; opacity: 1; }

  .reveal-armed .track-fill { transform: scaleX(0); transition: transform 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.3s; }
  .reveal-in .track-fill { transform: none; }
}

@keyframes rise { from { opacity: 0; transform: translateY(16px); } }
@keyframes word-up { from { transform: translateY(110%); } }
.hero-settle { animation: settle 1.8s cubic-bezier(0.16, 1, 0.3, 1) backwards; }
@keyframes settle { from { transform: scale(1.08); } }

/* Slide-ins start off to the side; clip so they never cause sideways scrolling. */
main { overflow-x: clip; }

@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important; animation-delay: 0ms !important;
    transition-duration: 1ms !important; scroll-behavior: auto !important;
  }
}
```

## Gotchas

- `.clip-reveal` frames need `position: relative; overflow: hidden` and a background colour, so a slow image never shows a hole.
- Don't put `.slide-l`/`.slide-r` on cells of a `gap-px` hairline grid: the grid's line colour shows behind them while they move. Put them on the card inside the cell.
- Re-run `animate-note-in` on swapped content (tabs, toggles) by giving the element a `key` that changes.
- The section wrapper must be the element `<Reveal>` renders. Nested `.stagger`, `.word` and similar elements anywhere inside it react to the same `.reveal-in`.
- For a reload-to-top fix, add a tiny inline head script that sets `history.scrollRestoration = "manual"` and scrolls to 0 only on reload. Otherwise a mid-page reload restores below the fold with everything already revealed.
