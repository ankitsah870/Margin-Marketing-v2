import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { LockIcon } from "@/components/icons";
import { Byline } from "@/components/pins/Comment";
import { PinMark } from "@/components/pins/Pin";
import { StatusChip } from "@/components/pins/StatusChip";
import { Abstract, Display, Label } from "@/components/v2/kit";
import { photos } from "@/content/photos";

/* Parts shared across /pricing, matching the v2 landing page design. */

// Small line icons, drawn on a 16px grid.
export const icons = {
  pin: "M8 14s4.5-4 4.5-7.5a4.5 4.5 0 1 0-9 0C3.5 10 8 14 8 14ZM8 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  list: "M6 4h7M6 8h7M6 12h7M3 4h.01M3 8h.01M3 12h.01",
  link: "M6.5 9.5 9.5 6.5M7 4.5l1-1a2.5 2.5 0 0 1 3.5 3.5l-1 1M9 11.5l-1 1A2.5 2.5 0 0 1 4.500 9l1-1",
  person: "M8 8a2.750 2.750 0 1 0 0-5.500 2.750 2.750 0 0 0 0 5.500ZM3 13.500a5 5 0 0 1 10 0",
  clock: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12ZM8 5v3l2 1.500",
  refund: "M4 6h6a3 3 0 0 1 0 6H7M4 6l2.500-2.500M4 6l2.500 2.500",
  rupee: "M4.500 3h7M4.500 6h7M5 3c5 0 5 6 0 6l4.500 4.500",
  chat: "M2.500 4.500a1.500 1.500 0 0 1 1.500-1.500h8a1.500 1.500 0 0 1 1.500 1.500v5a1.500 1.500 0 0 1-1.500 1.500H7l-3 2.500V11a1.500 1.500 0 0 1-1.500-1.500Z",
};

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

/** One header for every section: label and two-tone heading left, text or a link on the right, both ending on one line. */
export function Head({ label, id, lead, rest, children }: { label: string; id: string; lead: string; rest: string; children?: ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        <Label>{label}</Label>
        <Display id={id} lead={lead} rest={rest} stack className="mt-6" />
      </div>
      {children && <div className="max-w-sm text-[1.0625rem] text-ink-soft lg:justify-self-end">{children}</div>}
    </div>
  );
}

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-rule bg-white text-ink transition-colors duration-300 group-hover:border-electric/30 group-hover:bg-blue-soft group-hover:text-electric group-focus-visible:border-electric/30 group-focus-visible:bg-blue-soft group-focus-visible:text-electric">
      <svg width={18} height={18} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={icons[name]} />
      </svg>
    </span>
  );
}

/** Realistic client-project live review preview: browser viewport left, Margin comment thread rail right. */
export function Preview({ caption }: { caption: string }) {
  const shot = photos["design-teams"];
  return (
    <figure className="mt-16">
      <Abstract art="ribbons" sizes="100vw" priority className="px-4 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div
          aria-hidden
          className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white text-left shadow-[0_36px_90px_-30px_rgba(8,13,53,0.72)] ring-1 ring-white/25"
        >
          {/* Browser chrome with staging address and active Margin review status */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-[#f7f7f9] px-4 py-3 sm:gap-3 sm:px-5">
            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1.5 sm:flex">
                <span className="size-2.5 rounded-full bg-black/15" />
                <span className="size-2.5 rounded-full bg-black/15" />
                <span className="size-2.5 rounded-full bg-black/15" />
              </span>
              <span className="text-xs font-medium text-ink-soft sm:hidden">staging.vesperstudio.co</span>
              <span className="hidden text-xs font-medium text-ink-soft sm:inline">Vesper Studio · Client Sprint</span>
            </div>

            <div className="hidden min-w-0 flex-1 items-center justify-center sm:flex sm:max-w-xs">
              <p className="flex w-full min-w-0 items-center justify-center gap-1.5 rounded-full bg-white px-3 py-1 text-[0.75rem] text-ink-soft ring-1 ring-black/5">
                <LockIcon size={11} className="shrink-0 text-ink-faint" />
                <span className="truncate">staging.vesperstudio.co</span>
              </p>
            </div>

            <p className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-[0.6875rem] font-medium text-white sm:px-3">
              <span className="size-1.5 rounded-full bg-[#4ade80]" />
              Review active · 3 pins
            </p>
          </div>

          {/* Client site viewport + docked Margin review drawer */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            {/* Left: client website under review */}
            <div className="relative flex min-w-0 flex-col justify-between bg-white p-4 sm:p-8">
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-3 border-b border-rule/80 pb-4 text-xs text-ink-soft">
                  <span className="font-display text-lg tracking-[-0.02em] text-ink">Vesper Studio</span>
                  <div className="hidden items-center gap-5 sm:flex">
                    <span>Selected work</span>
                    <span>Practice</span>
                    <span>Journal</span>
                  </div>
                  <span className="shrink-0 rounded-full border border-rule px-3 py-1 text-[0.75rem] text-ink">Book consult</span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] sm:items-center">
                  <div className="min-w-0">
                    <p className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink-faint">
                      Architecture · Bengaluru
                    </p>
                    <p className="mt-2 font-display text-[1.625rem] leading-[1.08] tracking-[-0.025em] text-ink sm:text-[2.125rem]">
                      Quiet spaces,{" "}
                      <span className="relative inline-block rounded-md border border-dashed border-electric/80 bg-electric/[0.04] py-0.5 pl-1.5 pr-4 italic">
                        crafted for light.
                        <span className="pop-in absolute -right-2.5 -top-3" style={delay(1)}>
                          <PinMark n={1} size="sm" active />
                        </span>
                      </span>
                    </p>
                    <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-soft">
                      Private residences, timber millwork and daylight studies from concept to handover.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <span className="relative inline-flex items-center rounded-full bg-ink px-4 py-2 text-xs font-medium text-white">
                        View projects
                        <span className="pop-in absolute -right-2.5 -top-2.5" style={delay(3)}>
                          <PinMark n={3} tone="done" size="sm" />
                        </span>
                      </span>
                      <span className="text-xs text-ink-soft">2026 Monograph</span>
                    </div>
                  </div>

                  <div className="relative aspect-[4/3] w-full min-w-0 overflow-hidden rounded-xl bg-[#f4f4f6] ring-1 ring-black/5">
                    <Image
                      src={shot.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 260px, 100vw"
                      className="object-cover"
                    />
                    <span className="pop-in absolute left-3 top-3" style={delay(2)}>
                      <PinMark n={2} size="sm" />
                    </span>
                  </div>
                </div>

                {/* Architectural project preview strip */}
                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-rule/80 pt-5 sm:grid-cols-2">
                  <div className="min-w-0 rounded-xl bg-[#f7f7f8] p-3">
                    <p className="text-[0.6875rem] text-ink-faint">01 · Indiranagar</p>
                    <p className="mt-1 text-xs font-medium text-ink">Courtyard House</p>
                  </div>
                  <div className="min-w-0 rounded-xl bg-[#f7f7f8] p-3">
                    <p className="text-[0.6875rem] text-ink-faint">02 · Coorg</p>
                    <p className="mt-1 text-xs font-medium text-ink">Timber Pavilion</p>
                  </div>
                </div>
              </div>

              {/* Subtle floating Margin review bar */}
              <div className="mt-5 hidden items-center justify-between gap-3 rounded-full bg-ink px-4 py-2 text-[0.75rem] text-white/90 shadow-lg sm:flex">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-[#4ade80]" />
                  Click anywhere to pin feedback
                </span>
                <span className="text-white/60">No client login required</span>
              </div>
            </div>

            {/* Right: docked Margin comment drawer */}
            <aside className="flex min-w-0 flex-col justify-between border-t border-rule bg-[#fafafa] p-4 sm:p-5 lg:border-l lg:border-t-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
                  <p className="text-xs font-medium text-ink">Page comments · 3</p>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[0.6875rem] text-ink-soft ring-1 ring-black/5">
                    Guest link active
                  </span>
                </div>

                {/* Active focused thread */}
                <div className="mt-4 min-w-0 rounded-xl bg-white p-3.5 shadow-[0_12px_30px_-20px_rgba(8,13,53,0.3)] ring-1 ring-black/5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <PinMark n={1} size="sm" />
                      <Byline person={{ name: "Rohan Mehta", side: "Client" }} />
                    </span>
                    <StatusChip status="In progress" />
                  </div>
                  <p className="mt-2.5 text-[0.8125rem] leading-snug text-ink">
                    Tighten headline spacing so the studio image sits higher above the fold.
                  </p>
                  <div className="mt-3 rounded-lg border-l-2 border-note bg-note-soft px-2.5 py-2">
                    <p className="flex items-center gap-1.5 text-[0.6875rem] font-medium text-ink">
                      <LockIcon size={11} />
                      Internal note · Ankit
                    </p>
                    <p className="mt-1 text-[0.75rem] text-ink-soft">Reduced top gap to 48px — ready to confirm.</p>
                  </div>
                </div>

                {/* Other pinned items */}
                <ul className="mt-3 space-y-2">
                  <li className="flex min-w-0 items-center justify-between gap-2 rounded-xl bg-white/80 px-3 py-2.5 ring-1 ring-black/5">
                    <span className="flex min-w-0 items-center gap-2">
                      <PinMark n={2} size="sm" />
                      <span className="truncate text-xs text-ink">Use natural light photo from shoot</span>
                    </span>
                    <StatusChip status="In review" />
                  </li>
                  <li className="flex min-w-0 items-center justify-between gap-2 rounded-xl bg-white/80 px-3 py-2.5 ring-1 ring-black/5">
                    <span className="flex min-w-0 items-center gap-2">
                      <PinMark n={3} tone="done" size="sm" />
                      <span className="truncate text-xs text-ink-soft line-through">Primary CTA button contrast</span>
                    </span>
                    <StatusChip status="Done" />
                  </li>
                </ul>
              </div>

              <div className="mt-4 border-t border-rule pt-3">
                <p className="rounded-full bg-white px-3.5 py-2 text-xs text-ink-faint ring-1 ring-black/5">
                  Reply on pin #1…
                </p>
              </div>
            </aside>
          </div>
        </div>
      </Abstract>
      <figcaption className="mt-4 text-center text-xs text-ink-faint">{caption}</figcaption>
    </figure>
  );
}
