import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { PinMark } from "@/components/pins/Pin";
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

const floating = "pop-in absolute rounded-2xl bg-white shadow-[0_24px_60px_-24px_rgba(8,13,53,0.55)] ring-1 ring-black/5";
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
    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-rule bg-white text-ink">
      <svg width={18} height={18} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={icons[name]} />
      </svg>
    </span>
  );
}

/** A believable page from an invented studio, with notes pinned on it. */
export function Preview({ caption }: { caption: string }) {
  const shot = photos.agencies;
  return (
    <figure className="mt-16">
      <Abstract art="ribbons" sizes="100vw" priority className="px-4 py-10 sm:px-16 sm:py-16">
        <div aria-hidden className="relative mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-2xl bg-white text-left shadow-[0_32px_80px_-32px_rgba(8,13,53,0.6)]">
            <div className="flex items-center justify-between gap-4 border-b border-rule px-6 py-4 text-xs text-ink-soft">
              <span className="text-sm font-semibold text-ink">Northwind</span>
              <span className="hidden gap-6 sm:flex">
                <span>Work</span>
                <span>Services</span>
                <span>Pricing</span>
              </span>
              <span className="rounded-full border border-rule px-3 py-1">Contact</span>
            </div>
            <div className="grid gap-6 p-6 sm:grid-cols-[1.1fr_1fr] sm:items-center sm:p-8">
              <div>
                <p className="text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2rem]">Websites that bring you clients.</p>
                <p className="mt-3 text-sm text-ink-soft">We design and build small business sites in three weeks.</p>
                <span className="relative mt-5 inline-block rounded-full bg-ink px-5 py-2 text-xs font-medium text-white">
                  Start a project
                  <span className="pop-in absolute -right-3 -top-3" style={delay(2)}>
                    <PinMark n={2} size="sm" />
                  </span>
                </span>
              </div>
              <div className="relative aspect-[4/3]">
                <Image src={shot.src} alt="" fill sizes="(min-width: 640px) 320px, 100vw" className="rounded-xl object-cover" />
                <span className="pop-in absolute right-3 top-3" style={delay(3)}>
                  <PinMark n={3} size="sm" />
                </span>
              </div>
            </div>
            <ul className="grid grid-cols-3 gap-3 px-6 pb-6 sm:px-8 sm:pb-8">
              {[
                ["Design", "From ₹40,000"],
                ["Build", "From ₹60,000"],
                ["Care", "₹4,000 a month"],
              ].map(([name, price]) => (
                <li key={name} className="rounded-xl bg-[#f4f4f4] p-3 sm:p-4">
                  <p className="text-sm font-medium text-ink">{name}</p>
                  <p className="mt-1 text-xs text-ink-soft">{price}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${floating} -left-2 top-24 hidden items-center gap-3 p-3 sm:flex lg:-left-44`} style={delay(1)}>
            <PinMark n={1} size="sm" />
            <span className="text-sm text-ink">Say who this is for.</span>
          </div>
          <div className={`${floating} -right-2 -top-6 p-4 lg:-right-16`} style={delay(4)}>
            <p className="tnum text-[2rem] font-medium leading-none tracking-[-0.03em] text-ink">32</p>
            <p className="mt-1 text-xs text-ink-soft">notes</p>
          </div>
          <div className={`${floating} -bottom-6 right-4 flex items-center gap-3 p-3 lg:-right-10`} style={delay(5)}>
            <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">Must fix</span>
            <span className="tnum text-lg font-medium text-ink">6</span>
          </div>
        </div>
      </Abstract>
      <figcaption className="mt-4 text-center text-xs text-ink-faint">{caption}</figcaption>
    </figure>
  );
}
