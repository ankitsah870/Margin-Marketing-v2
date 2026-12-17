import Link from "next/link";
import { audiences } from "@/content/audiences";
import { reviewTypes } from "@/content/reviewTypes";
import { art, shots } from "./kit";

const columns = [
  {
    title: "Product",
    links: [
      ...reviewTypes.map((t) => ({ href: `/product#${t.slug}`, label: t.title })),
      { href: "/#review-board", label: "Review Board" },
    ],
  },
  { title: "Use cases", links: audiences.map((a) => ({ href: `/use-cases#${a.slug}`, label: a.name })) },
  {
    title: "Margin",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function V2Footer() {
  return (
    <footer className="mx-auto max-w-[90rem] px-6 pb-8 pt-20 sm:px-10 lg:px-16">
      <div className="grid gap-10 border-t border-rule pt-10 sm:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <p className="max-w-xs text-[0.9375rem] text-ink-soft">
          Pay for your projects, not your clients. Margin is a visual feedback tool for live websites, web apps, mobile apps, images and PDFs.
        </p>
        {columns.map((c) => (
          <nav key={c.title} aria-label={`${c.title} links`}>
            <p className="text-sm text-ink-faint">{c.title}</p>
            <ul className="mt-4 space-y-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.9375rem] text-ink-soft transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      {/* The wordmark set as type, running the full width of the page. */}
      <p aria-hidden className="mt-20 select-none font-display text-[clamp(6rem,24vw,22rem)] leading-[0.8] tracking-[-0.04em] text-ink">
        margin<span className="text-electric">.</span>
      </p>
      <p className="mt-6 text-sm text-ink-faint">© 2026 Margin</p>
      <p className="mt-2 text-xs text-ink-faint">
        Photos and artwork from Unsplash by {[...new Set([...Object.values(art), ...Object.values(shots)].map((a) => a.credit))].join(", ")}.
      </p>
    </footer>
  );
}
