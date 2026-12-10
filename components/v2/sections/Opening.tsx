import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRightIcon } from "../../icons";
import { PinMark } from "../../pins/Pin";
import { Reveal } from "../../Reveal";
import { ScrubText } from "../../ScrubText";
import { ActionLink, maskWords } from "../../ui";
import {
  Abstract,
  Band,
  Display,
  Label,
  SecondaryLink,
  art,
  type,
} from "../kit";
import { FeatureSteps } from "./FeatureSteps";

/** Floating UI used in demos: white, thin ring, soft shadow. */
export const tile =
  "rounded-xl bg-white shadow-[0_10px_30px_-14px_rgba(17,17,17,0.3)] ring-1 ring-black/5";

/* ---------- 02 Hero ---------- */

/** The signature moment: Margin's dashed outline marks "exactly" and a pin lands on it. */
function HeroTitle() {
  const [before, next] = maskWords("Feedback,", 0);
  const [after] = maskWords("where it belongs.", next + 1);
  return (
    <h1
      id="hero-title"
      className="hero-words font-display text-[clamp(3.25rem,1.4rem+6.2vw,6.5rem)] leading-[0.95] tracking-[-0.03em] text-white"
    >
      {before}{" "}
      <span className="relative inline-block">
        <span className="word">
          <span className="italic" style={{ "--i": next } as CSSProperties}>
            exactly
          </span>
        </span>
        <span
          aria-hidden
          className="absolute -inset-x-[0.08em] inset-y-[0.04em] animate-note-in rounded-[0.18em] border-2 border-dashed border-white/80 [animation-delay:1000ms]"
        />
        {/* Blank pin: the heading's text stays exactly "Feedback, exactly where it belongs." */}
        <span
          aria-hidden
          className="absolute -right-[0.3em] -top-[0.12em] size-[0.32em] animate-pin-drop rounded-[50%_50%_50%_0] bg-electric shadow-[0_6px_16px_-4px_rgba(0,0,0,0.4)] ring-2 ring-white [animation-delay:1250ms]"
        />
      </span>{" "}
      {after}
    </h1>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto max-w-[90rem] px-4 sm:px-6"
    >
      {/* Navy underneath, so the hero still reads if the artwork fails to load. */}
      <div className="relative flex min-h-[max(34rem,calc(100svh-6.5rem))] flex-col justify-between overflow-hidden rounded-[28px] bg-navy p-6 sm:p-10 lg:p-14">
        <Image
          src={art.ribbons.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-settle object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,13,53,0.5),rgba(8,13,53,0.05)_30%,rgba(8,13,53,0.15)_55%,rgba(8,13,53,0.8))]" />

        <div className="relative flex items-start justify-between gap-6">
          <p className="hero-rise text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white/85">
            Visual feedback for digital work
          </p>
          {/* A small review indicator, like the one Margin shows during a review, with the note stacked under it so they never overlap. */}
          <div className="hidden flex-col items-end gap-4 sm:flex">
            <p className="hero-rise flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs text-white/90 ring-1 ring-white/20 backdrop-blur [--d:900ms]">
              <span aria-hidden className="size-2 rounded-full bg-[#4ade80]" />{" "}
              Review in progress · 3 comments
            </p>
            {/* A pinned note, as a client would leave it. */}
            <div
              aria-hidden
              className={`${tile} hidden w-60 animate-note-in p-4 [animation-delay:1500ms] lg:block`}
            >
              <p className="flex items-center gap-2 text-xs text-ink-faint">
                <PinMark n={1} size="sm" /> Dana · Client
              </p>
              <p className="mt-2 text-sm text-ink">
                Can this headline sit one line higher?
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <HeroTitle />
          <div className="hero-rise mt-10 grid gap-8 [--d:700ms] lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-xl">
              <p className="text-[1.0625rem] text-white/90">
                Review websites, web apps, mobile apps, images and PDFs. Pin
                feedback to the exact spot, talk it through and keep every
                decision connected to the work.
              </p>
              <p className="mt-4 text-sm text-white/65">
                Your client clicks the spot they mean. You see what to change,
                talk it through and close it when it’s done.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <ActionLink href="/early-access" tone="light">
                Get early access
              </ActionLink>
              <SecondaryLink href="/product" tone="dark">
                See the product
              </SecondaryLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 Why Margin ---------- */

export function WhyMargin() {
  return (
    <Band labelledBy="why-title">
      {/* Two columns of equal height: the image stretches to the text, so the section has no downward slope. */}
      <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <div>
          <Label>Why Margin</Label>
          <h2 id="why-title" className="sr-only">
            Why clients’ feedback goes missing
          </h2>
          <ScrubText
            className="mt-6 text-[clamp(1.75rem,1.35rem+1.5vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink"
            lead="Clients don’t give bad feedback. They give it in the wrong place."
            rest="Margin keeps every comment on the work it’s about."
          />
          <p className="mt-8 max-w-xl text-[1.0625rem] text-ink-soft">
            Feedback gets scattered across emails, screenshots and
            conversations. Margin keeps every comment connected to the work it’s
            about, so teams can understand what needs to change and move forward
            with clarity.
          </p>
        </div>
        <figure className="min-h-80">
          <Abstract
            art="blur"
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="h-full min-h-80 !rounded-2xl"
          >
            <PinMark
              n={3}
              className="absolute left-[38%] top-[40%] animate-pin-drop [animation-delay:400ms]"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-xs text-ink-soft backdrop-blur">
              One comment, pinned where it belongs.
            </figcaption>
          </Abstract>
        </figure>
      </div>
    </Band>
  );
}

/* ---------- 04 Review types ---------- */

const types: { slug: string; name: string; body: string }[] = [
  {
    slug: "websites",
    name: "Websites",
    body: "Review live websites with the Margin Chrome extension. Pin comments directly to page elements and keep feedback connected to the actual experience.",
  },
  {
    slug: "web-apps",
    name: "Web apps",
    body: "Review web apps and dashboards screen by screen. Capture feedback on the interface and keep product discussions organised.",
  },
  {
    slug: "mobile-apps",
    name: "Mobile apps",
    body: "Collect visual feedback on mobile app screens, point to the exact areas that need work and keep every app conversation in one place.",
  },
  {
    slug: "images",
    name: "Images",
    body: "Upload an image and let reviewers pin comments to the exact area they mean.",
  },
  {
    slug: "pdfs",
    name: "PDFs",
    body: "Comment on specific areas and pages. Keep document feedback organised and easy to follow.",
  },
];

export function ReviewTypes() {
  return (
    // plain: the heading and the list reveal on their own, so the rows animate when you reach them, not while still below the fold.
    <Band id="review-types" labelledBy="types-title" plain>
      <Reveal>
        <Label>What you can review</Label>
        <Display
          id="types-title"
          lead="One way to review"
          rest="everything you make."
          className="mt-6 max-w-[18ch]"
        />
        <p className="mt-6 max-w-xl text-[1.0625rem] text-ink-soft">
          From live websites to individual design files, bring every visual
          review into one consistent workflow.
        </p>
      </Reveal>
      {/* A title column just wide enough for the longest name keeps each description close to its title. No outer lines. */}
      <Reveal inset="18%">
        <ol className="stagger mt-20 lg:mt-32">
          {types.map((t, i) => (
            // Each row's line draws in across the page (.rule-draw), staggered by --i; the title rises from a mask like the headings.
            <li
              key={t.slug}
              style={{ "--i": i } as CSSProperties}
              className="rule-draw first:*:pt-0 last:*:pb-0"
            >
              {/* Same columns as the published version; cap-height trims put the number, title and description tops on one line. */}
              <Link
                href={`/product#${t.slug}`}
                className="group grid items-start gap-x-6 gap-y-4 py-10 sm:grid-cols-[4rem_1fr_1.4fr_auto]"
              >
                <span className="tnum text-sm text-ink-faint [text-box:trim-start_cap_alphabetic]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className={`${type.rowTitle} [text-box:trim-both_cap_alphabetic] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-focus-visible:translate-x-2`}
                >
                  {maskWords(t.name, i * 2)[0]}
                </h3>
                <p className="max-w-md text-base text-ink-soft [text-box:trim-start_cap_alphabetic]">
                  {t.body}
                </p>
                <ArrowUpRightIcon
                  size={18}
                  aria-hidden
                  className="hidden shrink-0 text-ink-faint transition-[transform,color] duration-300 group-hover:rotate-45 group-hover:text-electric sm:block"
                />
                <span className="sr-only">
                  Read more about {t.name.toLowerCase()} reviews
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Reveal>
    </Band>
  );
}

/* ---------- 05 Features ---------- */

const features = [
  {
    title: "Pinned comments",
    body: "Click the exact spot. A numbered pin keeps the note there.",
  },
  {
    title: "One thread per pin",
    body: "Replies stay with the spot they are about.",
  },
  {
    title: "Internal notes",
    body: "Your team talks privately. The client never sees it.",
  },
  { title: "Review Board", body: "Every comment moves from To do to Done." },
  {
    title: "Chrome extension",
    body: "Review live websites from your browser.",
  },
  { title: "Activity history", body: "See what changed, who did it and when." },
];

/** Six features as rising steps. */
export function Features() {
  return (
    <Band id="features" labelledBy="features-title" plain>
      <Reveal>
        <Label>Features</Label>
        <Display
          id="features-title"
          lead="Everything a review needs."
          rest="Nothing it doesn’t."
          stack
          className="mt-6"
        />
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ActionLink href="/early-access">Get early access</ActionLink>
          <SecondaryLink href="/product">See the product</SecondaryLink>
        </div>
      </Reveal>
      <Reveal inset="18%">
        <FeatureSteps features={features} />
      </Reveal>
    </Band>
  );
}
