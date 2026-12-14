import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { BookButton } from "@/components/PayLink";
import { Reveal } from "@/components/Reveal";
import { ActionLink } from "@/components/ui";
import { Abstract, Band, Display, Label, SecondaryLink, type } from "@/components/v2/kit";
import { Head, Icon, Preview } from "@/components/v2/pageParts";
import { brand } from "@/content/brand";
import { bookingUrl } from "@/content/payment";
import { photos } from "@/content/photos";

export const metadata: Metadata = {
  title: "Get your website reviewed",
  description: `Five fixes for your home page, pinned on a screenshot, for ₹999 ($15). Bigger ${brand} website reviews from ₹5,999. No sign-up.`,
};

const bookFields = ["Name", "Website address", "What the site is for", "Who it is for"];
const book = (name: string) => bookingUrl(`Book a review: ${name}`, bookFields);

// Three plans, the middle one highlighted. The First Look fee comes off a bigger review.
const plans = [
  {
    name: "First Look",
    text: "For one page you are not sure about.",
    inr: 999,
    usd: 15,
    time: "Ready in 24 hours",
    cta: "Get my 5 fixes",
    gets: ["The 5 fixes that matter most on your home page", "Ranked, so you know what to do first", "Pinned on a screenshot, one link, no sign-up", "Fee taken off a bigger review"],
  },
  {
    name: "Full Review",
    badge: "Best choice",
    text: "For a site that should bring you clients.",
    inr: 5999,
    usd: 99,
    time: "Ready in 3 days",
    cta: "Book Full Review",
    gets: [
      "Up to 5 pages, desktop and mobile",
      "25–40 notes on layout, type, colour, copy and trust",
      "Each note tagged Must, Should or Nice to fix",
      "5-minute video walkthrough",
      "One round of questions by email",
    ],
  },
  {
    name: "Launch Ready",
    text: "For a site that is about to go live.",
    inr: 8999,
    usd: 149,
    time: "Ready in 4 days",
    cta: "Book Launch Ready",
    gets: [
      "Everything in Full Review",
      "Up to 8 pages",
      "Basic accessibility check: contrast, text size, tap targets",
      "Sign-up or checkout flow, step by step",
      "One re-check after your fixes",
    ],
  },
];

// "What we check": four cards, the description opens on hover or keyboard focus.
const checks = [
  { title: "First impression", tag: "copy", photo: photos.hero, body: "Does a visitor understand what you sell, and who it’s for, in a few seconds?" },
  { title: "Layout and type", tag: "design", photo: photos.freelancers, body: "Hierarchy, spacing, colour and whether the text is easy to read." },
  { title: "Phone view", tag: "mobile", photo: photos["product-teams"], body: "Menu, text size and tap targets on a small screen. In Full Review and Launch Ready." },
  { title: "Trust and action", tag: "conversion", photo: photos.agencies, body: "Proof, navigation and whether the main button is hard to miss." },
];

// "What you get": staggered cards, placed like the reference.
const gets = [
  { icon: "pin", title: "Notes pinned on your pages", body: "Each note sits on the exact spot it’s about.", place: "lg:col-start-1 lg:row-start-1" },
  { icon: "list", title: "Ranked fixes", body: "You know what to change first and what can wait.", place: "lg:col-start-2 lg:row-start-1" },
  { icon: "link", title: "One link, no sign-up", body: "Open it, read it, send it to your developer.", place: "lg:col-start-2 lg:row-start-2" },
  { icon: "person", title: "Written by a designer", body: "A person reviews your site, not a tool.", place: "lg:col-start-3 lg:row-start-2" },
] as const;

const steps = [
  { title: "Book by email", body: "Send your website link, what the site is for and who it’s for." },
  { title: "Pay upfront", body: "We reply with the UPI details. No card needed." },
  { title: "Open one link", body: "Your notes are pinned on full-page screenshots of your site. No sign-up." },
];

const promises = [
  { tag: "for peace of mind", icon: "refund", title: "Full refund", body: "If the notes don’t help you, you get your money back." },
  { tag: "for your budget", icon: "rupee", title: "Rupee pricing", body: "One payment by UPI or bank transfer. No subscription." },
  { tag: "for quality", icon: "person", title: "One reviewer", body: "I read your site myself and write every note." },
  { tag: "for questions", icon: "chat", title: "Founder support", body: "On WhatsApp, in Hindi or English." },
] as const;

const faqs = [
  { q: "What do you need from me?", a: "Your website link, what the site is for and who it’s for." },
  { q: "How do I pay?", a: "Book by email and we reply with the UPI details, or bank transfer. You pay before the review starts. Outside India, email us and we’ll arrange it." },
  { q: "Do I need an account?", a: "No. You open one link and read the notes on screenshots of your site." },
  { q: "What if it isn’t useful?", a: "You get a full refund." },
  { q: "Do you review live, on my site?", a: "Not yet. Notes are pinned on full-page screenshots. Live website review is coming with the Chrome extension." },
  {
    q: `Can I use ${brand} with my own clients?`,
    a: (
      <>
        Yes. The review is our service, and the tool is yours to use. <Link href="/pricing" className="text-ink underline underline-offset-4">See pricing</Link>.
      </>
    ),
  },
];

export default function ReviewPage() {
  const photo = photos["design-teams"];
  return (
    <>
      <Band labelledBy="review-title" className="!pt-10 sm:!pt-16">
        <div className="flex flex-col items-center text-center">
          <Label>Website review</Label>
          <Display as="h1" id="review-title" lead="Your website," rest="reviewed and marked up." stack className="hero-words mt-6" />
          <p className="hero-rise mt-8 max-w-lg text-[1.125rem] text-ink-soft [--d:500ms]">A designer pins what to fix on screenshots of your site. Start with five fixes for ₹999.</p>
          <div className="hero-rise mt-10 flex flex-wrap items-center justify-center gap-4 [--d:650ms]">
            <ActionLink href="#packages">See prices</ActionLink>
            <SecondaryLink href="#what-you-get">What you get</SecondaryLink>
          </div>
        </div>
        <Preview caption="Example review of an invented site." />
      </Band>

      <Band labelledBy="check-title" className="!pt-0" plain>
        <Reveal>
          <Head label="What we check" id="check-title" lead="Every page, read" rest="like your visitor would.">
            <SecondaryLink href="#packages">See prices</SecondaryLink>
          </Head>
        </Reveal>
        <Reveal inset="12%">
          <ul className="stagger mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {checks.map((c) => (
              <li key={c.title} tabIndex={0} className="group flex min-h-72 flex-col justify-between gap-8 rounded-3xl bg-white p-6 ring-1 ring-black/5 lg:min-h-80">
                <div className="flex items-start justify-between gap-4">
                  <Image src={c.photo.src} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
                  <span className="rounded-full border border-rule px-4 py-2 text-xs text-ink-soft">{c.tag}</span>
                </div>
                <div>
                  <h3 className={type.title}>{c.title}</h3>
                  <div className="grid transition-[grid-template-rows] duration-500 ease-out lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-visible:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="mt-4 border-t border-rule pt-4 text-[0.9375rem] text-ink-soft">{c.body}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Band>

      <Band id="what-you-get" labelledBy="get-title" className="!pt-0" plain>
        <div className="rounded-3xl bg-[#f2f2f2] p-6 sm:p-12 lg:p-16">
          <Reveal>
            <Label>What you get</Label>
            <Display id="get-title" lead="Notes you can" rest="act on." className="mt-6" />
          </Reveal>
          <Reveal inset="12%">
            <ul className="stagger mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {gets.map((g) => (
                <li key={g.title} className={`flex min-h-56 flex-col justify-between gap-10 rounded-3xl bg-white p-6 ${g.place}`}>
                  <Icon name={g.icon} />
                  <div>
                    <h3 className={type.title}>{g.title}</h3>
                    <p className="mt-2 text-[0.9375rem] text-ink-soft">{g.body}</p>
                  </div>
                </li>
              ))}
              <li className="flex min-h-56 flex-col justify-between gap-10 rounded-3xl bg-gradient-to-br from-white via-white to-blue-soft p-6 shadow-[0_32px_64px_-32px_rgba(8,13,53,0.35)] sm:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-start-1">
                <Icon name="clock" />
                <div>
                  <p className="tnum text-[3rem] font-medium leading-none tracking-[-0.04em] text-ink">24h</p>
                  <p className="mt-2 text-[0.9375rem] text-ink-soft">for a First Look to reach you.</p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </Band>

      <Band id="packages" labelledBy="packages-title" className="group/prices !pt-0" plain>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <Label>Pricing</Label>
            <Display id="packages-title" lead="Plans that fit" rest="your site." className="mt-6" />
            <p className="mt-6 max-w-md text-[1.0625rem] text-ink-soft">One payment per review, no subscription. Not useful? Full refund.</p>
            <fieldset className="mt-8 flex rounded-full bg-[#f0f0f0] p-1">
              <legend className="sr-only">Currency</legend>
              {[
                ["inr", "Rupees"],
                ["usd", "Dollars"],
              ].map(([id, label]) => (
                <label key={id} className="cursor-pointer rounded-full px-5 py-2 text-sm font-medium text-ink-soft has-[:checked]:bg-white has-[:checked]:text-ink has-[:checked]:shadow-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric">
                  <input type="radio" name="currency" id={id} defaultChecked={id === "inr"} className="sr-only" />
                  {label}
                </label>
              ))}
            </fieldset>
          </div>
        </Reveal>
        <Reveal inset="12%">
          <ul className="stagger mt-12 grid gap-3 lg:grid-cols-3">
            {plans.map((p) => {
              const dark = Boolean(p.badge);
              const soft = dark ? "text-white/70" : "text-ink-soft";
              return (
                <li key={p.name} className={`flex flex-col rounded-2xl p-6 sm:p-8 ${dark ? "bg-ink" : "bg-[#f2f2f2]"}`}>
                  <div className="flex min-h-7 items-center justify-between gap-2">
                    <h3 className={`${type.title} ${dark ? "!text-white" : ""}`}>{p.name}</h3>
                    {p.badge && <span className="rounded-full bg-electric px-3 py-1 text-xs font-medium text-white">{p.badge}</span>}
                  </div>
                  <p className={`mt-2 text-sm ${soft}`}>{p.text}</p>
                  <div className={`mt-12 border-t pt-6 ${dark ? "border-white/15" : "border-ink/10"}`}>
                    <p className={`tnum text-[2.75rem] font-medium leading-none tracking-[-0.04em] ${dark ? "text-white" : "text-ink"}`}>
                      <span className="group-has-[#usd:checked]/prices:hidden">₹{p.inr.toLocaleString("en-IN")}</span>
                      <span className="hidden group-has-[#usd:checked]/prices:inline">${p.usd}</span>
                    </p>
                    <p className={`mt-2 text-sm ${soft}`}>{p.time}</p>
                  </div>
                  <ul className={`mt-6 space-y-3 text-[0.9375rem] ${dark ? "text-white/85" : "text-ink-soft"}`}>
                    {p.gets.map((g) => (
                      <li key={g} className="flex items-start gap-3">
                        <span className={`mt-1 grid size-4 shrink-0 place-items-center rounded-full ${dark ? "bg-white text-ink" : "bg-ink text-white"}`}>
                          <CheckIcon size={10} aria-hidden />
                        </span>
                        {g}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-12">
                    <BookButton href={book(p.name)} label={p.cta} dark={dark} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Band>

      <Band labelledBy="steps-title" className="!pt-0" plain>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Label>How it works</Label>
            <Display id="steps-title" lead="From link to" rest="fixes, step by step." stack className="mt-6" />
          </Reveal>
          <Reveal inset="12%">
            <ol className="stagger">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-rule py-8 first:pt-0 sm:grid-cols-[6rem_1fr]">
                  <span className="tnum text-[1.75rem] font-medium leading-none tracking-[-0.03em] text-ink">{String(i + 1).padStart(2, "0")}.</span>
                  <div>
                    <h3 className={type.title}>{s.title}</h3>
                    <p className="mt-3 max-w-md text-base text-ink-soft">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Band>

      <Band labelledBy="why-title" className="!pt-0" plain>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Label>Who reviews</Label>
            <Display id="why-title" lead="A small service," rest="on your side." stack className="mt-6" />
            <p className="mt-6 max-w-sm text-[1.0625rem] text-ink-soft">
              “I build {brand} and I do every review myself. If the notes don’t help you, I’d rather give your money back.”
            </p>
            <p className="mt-4 text-sm text-ink-faint">The founder, UI/UX designer</p>
          </Reveal>
          <Reveal inset="12%">
            <ul className="stagger grid gap-4">
              {promises.map((c) => (
                <li key={c.title} className="flex items-start justify-between gap-6 rounded-3xl bg-white p-6 ring-1 ring-black/5">
                  <div>
                    <p className="text-xs text-ink-faint">{c.tag}</p>
                    <h3 className={`mt-4 ${type.title}`}>{c.title}</h3>
                    <p className="mt-2 max-w-sm text-[0.9375rem] text-ink-soft">{c.body}</p>
                  </div>
                  <Icon name={c.icon} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Band>

      <Band labelledBy="faq-title" className="!pt-0" plain>
        <Reveal>
          <Head label="Questions" id="faq-title" lead="Before you book," rest="good to know.">
            Anything else? Ask in your booking email and you’ll get a straight answer.
          </Head>
        </Reveal>
        <Reveal inset="12%">
          <div className="mt-12 grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-square">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              {faqs.map((f) => (
                <details key={f.q} name="faq" className="group border-b border-rule">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 group-first:pt-0 [&::-webkit-details-marker]:hidden">
                    <h3 className={type.title}>{f.q}</h3>
                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#efefef] text-lg leading-none text-ink transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-lg pb-6 text-base text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Reveal>
      </Band>

      <Band labelledBy="end-title" className="!pt-0">
        <Abstract art="deep" sizes="100vw" className="px-6 py-16 sm:py-24">
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative flex flex-col items-center text-center">
            <Label tone="dark">First Look</Label>
            <Display id="end-title" tone="dark" lead="Five fixes," rest="ready in 24 hours." stack className="mt-6" />
            <p className="mt-6 max-w-md text-base text-white/80">₹999, one payment. The fee comes off a bigger review.</p>
            <div className="mt-10 w-64">
              <BookButton href={book("First Look")} label="Get my 5 fixes" dark />
            </div>
          </div>
        </Abstract>
      </Band>
    </>
  );
}
