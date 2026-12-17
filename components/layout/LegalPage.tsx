import type { ReactNode } from "react";
import { Band, Display, Label } from "../v2/kit";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Band labelledBy="legal-title" className="!pt-12 !pb-20 sm:!pt-16 sm:!pb-28 lg:!pt-20 lg:!pb-32">
      <Label>Legal</Label>
      <Display as="h1" id="legal-title" lead={title} className="hero-words mt-6" />
      <div className="hero-rise mt-10 max-w-[42rem] space-y-5 text-[1.0625rem] text-ink-soft [--d:400ms] [&_h2]:mt-10 [&_h2]:text-[1.25rem] [&_h2]:font-medium [&_h2]:text-ink">
        {children}
      </div>
    </Band>
  );
}
