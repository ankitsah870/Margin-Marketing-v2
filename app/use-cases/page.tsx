import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { PhotoCard } from "@/components/ui";
import { Closing } from "@/components/v2/Closing";
import { Band, Display, Label, shots, type } from "@/components/v2/kit";
import { audiences } from "@/content/audiences";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/use-cases",
  "Client feedback for agencies and freelancers",
  "How agencies, freelancers, design and product teams collect client feedback on design: one link, pinned comments and a board for every fix.",
);

export default function V2UseCases() {
  return (
    <>
      <Band labelledBy="cases-title" className="!pt-12 !pb-12 sm:!pt-16 sm:!pb-16 lg:!pt-20 lg:!pb-20">
        <Label>Use cases</Label>
        <Display as="h1" id="cases-title" lead="Made for people" rest="who share work." className="hero-words mt-6 max-w-[11ch]" />
        <p className="hero-rise mt-8 max-w-lg text-[1.125rem] text-ink-soft [--d:450ms]">
          Whoever you show work to, Margin gives them one clear place to say what should change.
        </p>
      </Band>

      <Band labelledBy="cases-list" plain>
        <h2 id="cases-list" className="sr-only">
          Who uses Margin
        </h2>
        <div className="border-b border-rule">
          {audiences.map((a, i) => (
            <Reveal key={a.slug} inset="12%">
              <article
                id={a.slug}
                aria-labelledby={`${a.slug}-title`}
                style={{ "--i": i } as CSSProperties}
                className="rule-draw grid scroll-mt-8 gap-8 py-12 md:grid-cols-[14rem_1fr] lg:grid-cols-[16rem_1fr_1.3fr] lg:gap-14 lg:py-16"
              >
                <PhotoCard
                  photo={shots[a.slug]}
                  sizes="(min-width: 1024px) 16rem, (min-width: 768px) 14rem, 100vw"
                  className="aspect-[4/3] !rounded-2xl"
                />
                <div>
                  <span className="tnum text-sm text-ink-faint">{String(i + 1).padStart(2, "0")}.</span>
                  <h3 id={`${a.slug}-title`} className={`mt-4 ${type.rowTitle}`}>
                    {a.name}
                  </h3>
                  <p className="mt-4 max-w-sm text-[1.0625rem] text-ink-soft">{a.summary}</p>
                </div>
                <ul className="stagger space-y-6 md:col-start-2 lg:col-start-auto">
                  {a.helps.map((h) => (
                    <li key={h.title} className="border-l border-rule pl-6">
                      <h4 className={type.small}>{h.title}</h4>
                      <p className="mt-1 text-[0.9375rem] text-ink-soft">{h.body}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Band>

      <Closing />
    </>
  );
}
