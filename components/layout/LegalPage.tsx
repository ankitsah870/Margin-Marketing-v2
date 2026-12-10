import type { ReactNode } from "react";
import { Heading } from "../ui";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <span className="inline-flex rounded-md bg-note-soft px-2 py-0.5 text-sm font-medium text-ink">Draft. Needs legal review before launch.</span>
      <Heading as="h1" lead={title} className="mt-5" />
      <div className="mt-8 max-w-[40rem] space-y-5 text-[1.0625rem] text-ink-soft [&_h2]:mt-10 [&_h2]:text-[1.25rem] [&_h2]:font-medium [&_h2]:text-ink">
        {children}
      </div>
    </div>
  );
}
