import Link from "next/link";
import { Wordmark } from "../brand/Wordmark";
import { askAccessPath } from "@/content/payment";
import { MenuIcon } from "../icons";

/** Sections of the v2 home; plain anchors, so they work without JavaScript and crawlers can follow them. */
export const v2Sections = [
  { href: "/#review-types", label: "Product" },
  { href: "/#use-cases", label: "Use cases" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/pricing", label: "Pricing" },
];

const cta =
  "rounded-full bg-ink px-4 py-2 text-[0.9375rem] font-medium text-white transition-[background-color,scale] duration-200 hover:bg-black active:scale-[0.97]";

export function V2Nav() {
  return (
    <header className="relative z-40 mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-6 py-6 sm:px-10 lg:px-16">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <Link href="/" aria-label="Margin home">
        <Wordmark />
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
        {v2Sections.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="text-[0.9375rem] text-ink-soft underline decoration-transparent underline-offset-[6px] transition-colors hover:text-ink hover:decoration-ink/30"
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <Link href={askAccessPath} className={cta}>
          Ask for access
        </Link>
        {/* Phones: a native disclosure menu, keyboard accessible with no script. */}
        <details className="group relative md:hidden">
          <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-rule text-ink [&::-webkit-details-marker]:hidden">
            <MenuIcon size={18} />
            <span className="sr-only">Menu</span>
          </summary>
          <nav
            aria-label="Main"
            className="absolute right-0 top-12 w-56 rounded-2xl bg-white p-2 shadow-[0_24px_60px_-20px_rgba(17,17,17,0.35)] ring-1 ring-black/5"
          >
            {v2Sections.map((l) => (
              <Link key={l.href} href={l.href} className="flex h-12 items-center rounded-xl px-4 text-[0.9375rem] text-ink hover:bg-card">
                {l.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
