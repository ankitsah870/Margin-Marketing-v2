import type { Metadata } from "next";
import { Closing } from "@/components/v2/Closing";
import { Abstract, Band, Display, Label, type } from "@/components/v2/kit";
import { reviewTypes } from "@/content/reviewTypes";
import { workflow } from "@/content/workflow";

export const metadata: Metadata = {
  title: "Product: review websites, web apps, mobile apps, images and PDFs",
  description:
    "How Margin works: pin comments to live websites, web app screens, mobile screens, images and PDF pages, reply in threads, keep internal notes private and track each change to done.",
};

export default function V2Product() {
  return (
    <>
      <Band labelledBy="product-title" className="!pb-12 !pt-14 sm:!pt-20">
        <Label>Product</Label>
        <Display as="h1" id="product-title" lead="One workspace" rest="for every review." className="hero-words mt-6 max-w-[11ch]" />
        <p className="hero-rise mt-8 max-w-lg text-[1.125rem] text-ink-soft [--d:500ms]">
          Websites, web apps, mobile screens, images and PDFs are all reviewed the same way: pin the spot, talk it
          through, close it.
        </p>
      </Band>

      <div className="px-4 sm:px-6">
        <Abstract art="curves" sizes="100vw" priority className="aspect-[16/9] sm:aspect-[21/8]" />
      </div>

      {/* One editorial row per review type; each is a link target from the home page and footer. */}
      <Band labelledBy="types-title">
        <h2 id="types-title" className="sr-only">
          What you can review
        </h2>
        <div className="border-b border-ink/10">
          {reviewTypes.map((t, i) => (
            <article
              key={t.slug}
              id={t.slug}
              aria-labelledby={`${t.slug}-title`}
              className="grid scroll-mt-8 gap-8 border-t border-ink/10 py-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-16"
            >
              <div>
                <span className="tnum text-sm text-ink-faint">{String(i + 1).padStart(2, "0")}.</span>
                <h3
                  id={`${t.slug}-title`}
                  className={`mt-4 ${type.rowTitle}`}
                >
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
          ))}
        </div>
      </Band>

      <Band id="how-it-works" labelledBy="how-title" className="scroll-mt-8 !pt-0">
        <Label>How it works</Label>
        <Display id="how-title" lead="How a review runs," rest="start to finish." className="mt-6 max-w-[13ch]" />
        <ol className="stagger mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {workflow.map((s, i) => (
            <li key={s.title} className="border-t border-ink/15 pt-6">
              <span className="tnum font-display text-[1.5rem] italic text-mute">{String(i + 1).padStart(2, "0")}</span>
              <h3 className={`mt-6 ${type.title}`}>{s.title}</h3>
              <p className="mt-2 max-w-xs text-base text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Closing />
    </>
  );
}
