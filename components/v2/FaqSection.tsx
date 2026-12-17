import type { ReactNode } from "react";
import { ChevronDownIcon } from "../icons";
import { Band, Display, Label, SecondaryLink, type } from "./kit";

export type FaqItem = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

/** Editorial FAQ band shared across Home and Pricing so both pages use the exact same typography, spacing, and chevron accordion UI. */
export function FaqSection({
  id = "faq",
  titleId = "faq-title",
  label = "Questions",
  lead,
  rest,
  intro,
  items,
}: {
  id?: string;
  titleId?: string;
  label?: string;
  lead: string;
  rest?: string;
  intro?: ReactNode;
  items: FaqItem[];
}) {
  return (
    <Band id={id} labelledBy={titleId}>
      <div className="grid lg:grid-cols-[1fr_1.6fr] lg:gap-x-12">
        <div className="lg:col-span-2">
          <Label>{label}</Label>
        </div>
        <div className="mt-8">
          <Display
            id={titleId}
            lead={lead}
            rest={rest}
            className="max-w-[11ch] [text-box:trim-start_cap_alphabetic]"
          />
          {intro && <div className="mt-6 max-w-xs text-base text-ink-soft">{intro}</div>}
        </div>
        <div className="stagger mt-12 self-start lg:mt-8">
          {items.map((f) => (
            <details key={f.q} className="group border-t border-rule first:border-t-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-8 group-first:pt-0 [&::-webkit-details-marker]:hidden">
                <h3 className={`${type.title} [text-box:trim-both_cap_alphabetic]`}>{f.q}</h3>
                <ChevronDownIcon
                  size={18}
                  aria-hidden
                  className="-my-1 shrink-0 text-ink-faint transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <div className="-mt-2 max-w-2xl pb-8 text-base text-ink-soft">
                <p>{f.a}</p>
                {f.link && (
                  <p className="mt-6">
                    <SecondaryLink href={f.link.href}>{f.link.label}</SecondaryLink>
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </Band>
  );
}
