import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Photo } from "@/content/photos";
import { ArrowUpRightIcon } from "./icons";
import { Reveal } from "./Reveal";

/** Vertical rhythm for a homepage band. */
export function Section({
  children,
  id,
  labelledBy,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  labelledBy?: string;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-14 sm:py-20 ${className}`}>
      <Reveal>{children}</Reveal>
    </section>
  );
}

/** Section eyebrow: a small soft-grey pill. On grey cards pass className="bg-white". */
export function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-[0.8125rem] font-medium text-ink ${className}`}>
      {children}
    </span>
  );
}

/**
 * Splits a string into masked words for the slide-up reveal (styles: .word in globals.css).
 * --i staggers each word. Anything that isn't a plain string passes through unchanged.
 */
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

/** Headline in two tones: the statement, then its continuation in grey. */
export function Heading({
  id,
  lead,
  rest,
  as: Tag = "h2",
  tone = "light",
  stacked = false,
  className = "",
}: {
  id?: string;
  lead: ReactNode;
  rest?: ReactNode;
  as?: "h1" | "h2";
  tone?: "light" | "dark";
  /** From small screens up, put the grey continuation on its own line. */
  stacked?: boolean;
  className?: string;
}) {
  // Fluid sizes: scale smoothly from phone to desktop instead of jumping at breakpoints.
  // h1 44px -> 76px, h2 32px -> 52px. Display sizes keep tight leading.
  const size =
    Tag === "h1"
      ? "text-[clamp(2.75rem,1.9rem+3.6vw,4.75rem)] leading-[1.02]"
      : "text-[clamp(2rem,1.55rem+1.9vw,3.25rem)] leading-[1.06]";
  const colors = tone === "dark" ? ["text-white", "text-white/55"] : ["text-ink", "text-mute"];
  const [leadWords, next] = maskWords(lead, 0);
  const [restWords] = maskWords(rest, next);
  return (
    <Tag id={id} className={`font-medium tracking-[-0.04em] ${colors[0]} ${size} ${className}`}>
      {leadWords}
      {rest && (
        <>
          {" "}
          <span className={`${colors[1]} ${stacked ? "sm:block" : ""}`}>{restWords}</span>
        </>
      )}
    </Tag>
  );
}

/** Black pill plus round arrow button: the site's primary action. */
export function ActionLink({
  href,
  children,
  tone = "dark",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  const fill = tone === "dark" ? "bg-ink text-white group-hover:bg-black" : "bg-white text-ink";
  return (
    <Link href={href} className="group inline-flex items-center gap-1 rounded-full transition-transform active:scale-[0.97]">
      <span className={`rounded-full px-5 py-3 in-[.v2]:flex in-[.v2]:h-12 in-[.v2]:items-center in-[.v2]:px-6 in-[.v2]:py-0 text-[0.9375rem] font-medium transition-colors ${fill}`}>
        {children}
      </span>
      <span
        aria-hidden
        className={`grid size-11 in-[.v2]:size-12 place-items-center rounded-full transition-transform group-hover:rotate-45 ${fill}`}
      >
        <ArrowUpRightIcon size={16} />
      </span>
    </Link>
  );
}

/** Text link with a small arrow, for secondary navigation. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1 text-[0.9375rem] font-medium text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink ${className}`}
    >
      {children}
      <ArrowUpRightIcon size={14} />
    </Link>
  );
}

/** Rounded photo with an optional label pinned to the bottom. */
export function PhotoCard({
  photo,
  sizes,
  className = "",
  children,
  priority,
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  children?: ReactNode;
  priority?: boolean;
}) {
  return (
    <div className={`clip-reveal group relative overflow-hidden rounded-3xl bg-card-deep ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      {children}
    </div>
  );
}
