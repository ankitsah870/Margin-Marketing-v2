import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Closing } from "@/components/v2/Closing";
import { Abstract, Band, Display, Label, type } from "@/components/v2/kit";
import { reviewTypes } from "@/content/reviewTypes";
import { workflow } from "@/content/workflow";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/product",
  "Product: feedback on live websites, apps, images and PDFs",
  "Pin client feedback on live websites, web apps, mobile apps, images and PDFs, keep team notes private and track every change to done.",
);

export default function V2Product() {
  return (
    <>
      <Band labelledBy="product-title" className="!pt-12 !pb-12 sm:!pt-16 sm:!pb-16 lg:!pt-20 lg:!pb-20">
        <Label>Product</Label>
        <Display as="h1" id="product-title" lead="One workspace" rest="for every review." className="hero-words mt-6 max-w-[11ch]" />
        <p className="hero-rise mt-8 max-w-lg text-[1.125rem] text-ink-soft [--d:450ms]">
          Live websites, web apps, mobile apps, images and PDFs are all reviewed the same way: pin the spot, talk it
          through, close it.
        </p>
      </Band>

      <div className="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
        <Reveal>
          <Abstract art="curves" sizes="100vw" priority className="aspect-[16/9] sm:aspect-[21/8]" />
        </Reveal>
      </div>

      {/* One editorial row per review type; each is a link target from the home page and footer. */}
      <Band labelledBy="types-title" plain>
        <h2 id="types-title" className="sr-only">
          What you can review
        </h2>
        <div className="border-b border-rule">
          {reviewTypes.map((t, i) => (
            <Reveal key={t.slug} inset="12%">
              <article
                id={t.slug}
                aria-labelledby={`${t.slug}-title`}
                style={{ "--i": i } as CSSProperties}
                className="rule-draw grid scroll-mt-8 gap-8 py-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-16"
              >
                <div>
                  <span className="tnum text-sm text-ink-faint">{String(i + 1).padStart(2, "0")}.</span>
                  <h3 id={`${t.slug}-title`} className={`mt-4 ${type.rowTitle}`}>
                    {t.title}
                  </h3>
                </div>
                <div>
                  <p className="max-w-xl text-[1.125rem] text-ink">{t.lede}</p>
                  <ul className="stagger mt-8 grid gap-6 sm:grid-cols-3">
                    {t.points.map((p) => (
                      <li key={p.title}>
                        <h4 className={type.small}>{p.title}</h4>
                        <p className="mt-2 text-[0.9375rem] text-ink-soft">{p.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Band>

      <Band id="how-it-works" labelledBy="how-title" className="scroll-mt-8" plain>
        <Reveal>
          <Label>How it works</Label>
          <Display id="how-title" lead="How a review runs," rest="start to finish." className="mt-6 max-w-[13ch]" />
        </Reveal>
        <Reveal inset="12%">
          <ol className="stagger mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map((s, i) => (
              <li key={s.title} className="border-t border-rule pt-6">
                <span className="tnum font-display text-[1.5rem] italic text-mute">{String(i + 1).padStart(2, "0")}</span>
                <h3 className={`mt-6 ${type.title}`}>{s.title}</h3>
                <p className="mt-2 max-w-xs text-base text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Band>

      <Closing />
    </>
  );
}
