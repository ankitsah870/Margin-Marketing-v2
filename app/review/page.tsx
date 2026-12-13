import type { Metadata } from "next";
import { PayLink } from "@/components/PayLink";
import { Band, Display, Label, type } from "@/components/v2/kit";
import { brand } from "@/content/brand";
import { paypalUrl, upiUrl } from "@/content/payment";

export const metadata: Metadata = {
  title: "Get your website reviewed",
  description: `Ankit reviews your website inside ${brand}: notes pinned on full-page screenshots, opened from one link, no sign-up. From $49 (₹2,999 in India).`,
};

const packages = [
  { name: "Starter", usd: 49, inr: 2999, notes: "10–15 notes", gets: ["1 page"] },
  { name: "Standard", usd: 99, inr: 5999, notes: "25–40 notes", gets: ["Up to 5 pages"] },
  { name: "Launch check", usd: 149, inr: 8999, notes: "40+ notes", gets: ["5 pages", "Mobile and desktop", "1 re-check"] },
];

const steps = [
  { title: "Pick a package and pay.", body: "Pay with PayPal, or with UPI in India." },
  { title: "Send your address.", body: "Write your website address and your email in the payment note." },
  { title: "Open one link.", body: "Your notes are pinned on full-page screenshots of your site, opened from one link, no sign-up." },
];

/** Empty frame for work that isn't ready yet, labelled so nobody mistakes it for a real sample. */
function Soon({ label }: { label: string }) {
  return <div className="grid aspect-video place-items-center rounded-2xl border border-dashed border-ink/20 text-sm text-ink-faint">{label}</div>;
}

export default function ReviewPage() {
  return (
    <>
      <Band labelledBy="review-title" className="!pb-12 !pt-14 sm:!pt-20">
        <Label>Website review</Label>
        <Display as="h1" id="review-title" lead="Ankit reviews your website" rest={`inside ${brand}.`} className="hero-words mt-6 max-w-[14ch]" />
        <p className="hero-rise mt-8 max-w-lg text-[1.125rem] text-ink-soft [--d:500ms]">
          Notes pinned on full-page screenshots of your site, opened from one link, no sign-up.
        </p>
        <ul className="stagger mt-14 grid gap-4 lg:grid-cols-3">
          {packages.map((p) => (
            <li key={p.name} className="flex flex-col rounded-2xl bg-[#f0f0f0] p-8">
              <h2 className={type.title}>{p.name}</h2>
              <p className="tnum mt-6 text-[2.5rem] font-medium leading-none tracking-[-0.03em] text-ink">${p.usd}</p>
              <p className="mt-2 text-sm text-ink-soft">₹{p.inr.toLocaleString("en-IN")} in India</p>
              <ul className="mt-6 space-y-2 text-base text-ink-soft">
                <li>{p.notes}</li>
                {p.gets.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <div className="mt-auto grid gap-2 pt-8">
                <PayLink href={paypalUrl(p.usd)} label="Pay with PayPal" primary />
                <PayLink href={upiUrl(p.inr, `${brand} review: ${p.name}`)} label="Pay with UPI" />
                <p className="text-center text-sm text-ink-soft">Not useful? Full refund.</p>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <Band labelledBy="steps-title">
        <Label>How it works</Label>
        <Display id="steps-title" lead="Three steps." className="mt-6" />
        <ol className="stagger mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-ink/15 pt-6">
              <span className="tnum text-sm text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
              <h3 className={`mt-4 ${type.title}`}>{s.title}</h3>
              <p className="mt-2 max-w-xs text-base text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band labelledBy="samples-title" className="!pt-0">
        <Label>Samples</Label>
        <Display id="samples-title" lead="See what you get." className="mt-6" />
        <div className="stagger mt-14 grid gap-4 md:grid-cols-2">
          <Soon label="Sample review 1: coming soon" />
          <Soon label="Sample review 2: coming soon" />
        </div>
        <div className="mt-4">
          <Soon label="60-second demo video: coming soon" />
        </div>
      </Band>
    </>
  );
}
