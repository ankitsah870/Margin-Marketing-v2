import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { photos } from "@/content/photos";
import { Reveal } from "../Reveal";
import { maskWords } from "../ui";

/* v2 building blocks: editorial, type-led, few boxes. Motion reuses the site's reveal system. */

/** Abstract artworks from Unsplash (credited in the v2 footer). */
export const art = {
  ribbons: { src: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=2400&q=80", credit: "Richard Horvath" },
  blur: { src: "https://images.unsplash.com/photo-1653417335247-1855d21f45d3?auto=format&fit=crop&w=2000&q=80", credit: "Pawel Czerwinski" },
  curves: { src: "https://images.unsplash.com/photo-1796282789087-51915ac58eac?auto=format&fit=crop&w=2400&q=80", credit: "Veli Batuhan Aytaç" },
  streaks: { src: "https://images.unsplash.com/photo-1748885105100-362f9b7bddfe?auto=format&fit=crop&w=2400&q=80", credit: "Alexander X." },
  deep: { src: "https://images.unsplash.com/photo-1690321607902-d97c4b909a23?auto=format&fit=crop&w=2400&q=80", credit: "Martin Martz" },
} as const;

/**
 * v2 type scale. The serif is reserved for the hero h1s; every section heading below is Geist sans.
 * h1 104px serif · h2 56px · rowTitle 32px · title 20px · small 17px · lead 18px · body 16px.
 */
export const type = {
  rowTitle: "text-[clamp(1.5rem,1.3rem+0.8vw,2rem)] font-medium leading-[1.15] tracking-[-0.025em] text-ink",
  title: "text-[1.25rem] font-medium leading-[1.3] tracking-[-0.015em] text-ink",
  small: "text-[1.0625rem] font-medium leading-[1.35] text-ink",
};

/** Audience photos: real people at work (the main site's Unsplash set, credited in the footer). */
export const shots = {
  agencies: photos.agencies,
  freelancers: photos.freelancers,
  "design-teams": photos["design-teams"],
  "product-teams": photos["product-teams"],
} as const;

/** Page band with generous vertical rhythm; reveals on scroll like the main site. */
export function Band({
  children,
  id,
  labelledBy,
  className = "",
  plain = false,
}: {
  children: ReactNode;
  id?: string;
  labelledBy?: string;
  className?: string;
  /** Skip the section-wide reveal. For tall sections whose parts each wrap themselves in <Reveal>, so a list animates when it is reached, not when the heading is. */
  plain?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`mx-auto max-w-[90rem] scroll-mt-6 px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32 ${className}`}>
      {plain ? children : <Reveal>{children}</Reveal>}
    </section>
  );
}

/** Section eyebrow: a small blue pin and an uppercase caption (not a pill, so it never reads as a button). */
export function Label({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`flex items-center gap-2 text-[0.75rem] font-medium uppercase tracking-[0.14em] ${tone === "dark" ? "text-white/70" : "text-ink-faint"}`}>
      <span aria-hidden className="size-2 shrink-0 rounded-[50%_50%_50%_0] bg-electric" />
      {children}
    </p>
  );
}

/** Display heading. h1: serif, continuation in grey italic. h2: Geist sans, continuation in grey. Words rise from a mask. */
export function Display({
  id,
  lead,
  rest,
  as: Tag = "h2",
  tone = "light",
  stack = false,
  className = "",
}: {
  id?: string;
  lead: string;
  rest?: string;
  /** Put the grey continuation on its own line. */
  stack?: boolean;
  as?: "h1" | "h2";
  tone?: "light" | "dark";
  className?: string;
}) {
  const size =
    Tag === "h1"
      ? "text-[clamp(3.25rem,1.6rem+5vw,6.5rem)] leading-[0.95]"
      : "text-[clamp(2.25rem,1.6rem+2vw,3.5rem)] leading-[1.06]";
  const face = Tag === "h1" ? "font-display tracking-[-0.025em]" : "font-sans font-medium tracking-[-0.035em]";
  const [leadWords, next] = maskWords(lead, 0);
  const [restWords] = maskWords(rest, next);
  return (
    <Tag id={id} className={`${face} ${tone === "dark" ? "text-white" : "text-ink"} ${size} ${className}`}>
      {leadWords}
      {rest && (
        <>
          {" "}
          <span className={`${stack ? "block " : ""}${Tag === "h1" ? "italic " : ""}${tone === "dark" ? "text-white/60" : "text-mute"}`}>{restWords}</span>
        </>
      )}
    </Tag>
  );
}

/** Secondary action: an outlined pill the same height as ActionLink, so it reads as a button, not a link. */
export function SecondaryLink({ href, children, tone = "light" }: { href: string; children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center h-12 rounded-full border px-6 text-[0.9375rem] font-medium transition-[background-color,scale] duration-200 active:scale-[0.97] ${tone === "dark" ? "border-white/45 text-white hover:bg-white/10" : "border-ink/15 text-ink hover:bg-ink/[0.04]"}`}
    >
      {children}
    </Link>
  );
}

/** One of the abstract artworks, opening from a slightly smaller frame as it scrolls in. */
export function Abstract({
  art: name,
  sizes,
  className = "",
  priority,
  children,
}: {
  art: keyof typeof art;
  sizes: string;
  className?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`clip-reveal relative overflow-hidden rounded-[28px] bg-pin ${className}`}>
      <Image src={art[name].src} alt="" fill sizes={sizes} priority={priority} className="object-cover" />
      {children}
    </div>
  );
}
