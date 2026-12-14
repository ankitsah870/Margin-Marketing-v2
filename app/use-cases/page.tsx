import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { PhotoCard } from "@/components/ui";
import { Closing } from "@/components/v2/Closing";
import { Band, Display, Label, shots, type } from "@/components/v2/kit";
import { audiences } from "@/content/audiences";

export const metadata: Metadata = pageMeta(
  "/use-cases",
  "Client feedback for agencies and freelancers",
  "How agencies, freelancers, design and product teams collect client feedback on design: one link, pinned comments and a board for every fix.",
);

export default function V2UseCases() {
  return (
    <>
      <Band labelledBy="cases-title" className="!pb-8 !pt-14 sm:!pt-20">
        <Label>Use cases</Label>
        <Display as="h1" id="cases-title" lead="Made for people" rest="who share work." className="hero-words mt-6 max-w-[11ch]" />
        <p className="hero-rise mt-8 max-w-lg text-[1.125rem] text-ink-soft [--d:500ms]">
          Whoever you show work to, Margin gives them one clear place to say what should change.
        </p>
      </Band>

      <Band labelledBy="cases-list" className="!pt-8">
        <h2 id="cases-list" className="sr-only">
          Who uses Margin
        </h2>
        <div className="border-b border-ink/10">
          {audiences.map((a, i) => (
            <article
              key={a.slug}
              id={a.slug}
              aria-labelledby={`${a.slug}-title`}
              className="grid scroll-mt-8 gap-8 border-t border-ink/10 py-12 md:grid-cols-[14rem_1fr] lg:grid-cols-[16rem_1fr_1.3fr] lg:gap-14 lg:py-16"
            >
              <PhotoCard
                photo={shots[a.slug]}
                sizes="(min-width: 1024px) 16rem, (min-width: 768px) 14rem, 100vw"
                className="aspect-[4/3] !rounded-2xl"
              />
              <div>
                <span className="tnum text-sm text-ink-faint">{String(i + 1).padStart(2, "0")}.</span>
                <h3
                  id={`${a.slug}-title`}
                  className={`mt-4 ${type.rowTitle}`}
                >
                  {a.name}
                </h3>
                <p className="mt-4 max-w-sm text-[1.0625rem] text-ink-soft">{a.summary}</p>
              </div>
              <ul className="stagger space-y-6 md:col-start-2 lg:col-start-auto">
                {a.helps.map((h) => (
                  <li key={h.title} className="border-l border-ink/15 pl-6">
                    <h4 className={type.small}>{h.title}</h4>
                    <p className="mt-1 text-[0.9375rem] text-ink-soft">{h.body}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Band>

      <Closing />
    </>
  );
}
