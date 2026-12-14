import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRightIcon, CheckIcon } from "@/components/icons";
import { CtaPair } from "@/components/CtaPair";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { BookButton } from "@/components/PayLink";
import { Reveal } from "@/components/Reveal";
import { Abstract, Band, Display, Label, SecondaryLink, type } from "@/components/v2/kit";
import { Head, Icon, Preview } from "@/components/v2/pageParts";
import { brand } from "@/content/brand";
import { offer } from "@/content/offer";
import { claimStudioUrl as claimStudio, claimUrl as claim, startFreeUrl as startFree } from "@/content/payment";
import { jsonLd } from "@/lib/jsonLd";
import { pageMeta, siteUrl } from "@/lib/site";
import { photos } from "@/content/photos";

export const metadata: Metadata = pageMeta(
  "/pricing",
  "Pricing: free, or pay once for lifetime",
  `Pay for your projects, not your clients. Free for 1 project. Lifetime deal: ₹${offer.inr.toLocaleString("en-IN")} ($${offer.price}) once, ${offer.spots} seats, 7-day refund.`,
);

// Solo and Studio are not sold yet: they show a price and a list to join. Yearly is ten months' price.
const plans = [
  {
    name: "Free",
    text: "No more “which button?” on your first client project.",
    inr: 0,
    usd: 0,
    cta: "Start free",
    gets: ["1 active project, just you", "Unlimited client guests", "Pins on screenshots, images and PDFs", "Guest links, no sign-up", "Review Board"],
    soon: [],
  },
  {
    name: "Solo",
    badge: "Pricing at launch",
    text: "Fewer revision rounds for freelancers and founders.",
    inr: offer.solo.inr,
    usd: offer.solo.usd,
    cta: "Join the list",
    gets: ["Unlimited active projects, just you", "Unlimited client guests", "Everything in Free", "Internal notes your client can’t see", "Activity history"],
    soon: ["Comment on live websites"],
  },
  {
    name: "Studio",
    badge: "Pricing at launch",
    text: "Your whole team in the same projects, for one flat price.",
    inr: offer.studio.inr,
    usd: offer.studio.usd,
    cta: "Join the list",
    gets: [
      "Up to 5 members",
      "Unlimited active projects",
      "Unlimited client guests",
      "Assign comments to teammates",
      "A “My work” list for each person",
      "Internal notes and activity history",
    ],
    soon: ["Comment on live websites"],
  },
];

// Four cards, the description opens on hover or keyboard focus.
const audiences = [
  { title: "Freelancers", tag: "solo", photo: photos.freelancers, body: "Send one link instead of chasing comments across chats." },
  { title: "Agencies", tag: "studio", photo: photos.agencies, body: "Keep each client’s comments in that client’s project." },
  { title: "Design teams", tag: "studio", photo: photos["design-teams"], body: "Discuss each change on the spot it is about." },
  { title: "Product teams", tag: "studio", photo: photos["product-teams"], body: "See what is To do, In progress, In review and Done." },
];

const included = [
  { icon: "pin", title: "Pinned comments", body: "Your client marks the exact spot, so nobody has to guess.", place: "lg:col-start-1 lg:row-start-1" },
  { icon: "chat", title: "One thread per pin", body: "Each change is discussed in one place.", place: "lg:col-start-2 lg:row-start-1" },
  { icon: "list", title: "Review Board", body: "To do, In progress, In review, Done. Sign-off is easy to see.", place: "lg:col-start-2 lg:row-start-2" },
  { icon: "link", title: "Guest links", body: "Clients comment on images and PDFs without an account.", place: "lg:col-start-3 lg:row-start-2" },
] as const;

const rows = [
  ["Active projects", "1", "Unlimited", "Unlimited", ""],
  ["Team members", "Just you", "Just you", "Up to 5", ""],
  ["Client guests", "Unlimited", "Unlimited", "Unlimited", "Works today"],
  ["Screenshot, image and PDF uploads", true, true, true, "Works today"],
  ["Pinned comments, one thread per pin", true, true, true, "Works today"],
  ["Review Board", true, true, true, "Works today"],
  ["Internal notes", false, true, true, "Works today"],
  ["Assign comments and “My work”", false, false, true, "Works today"],
  ["Activity history", false, true, true, "Works today"],
  ["Comment on live websites", false, true, true, "Arriving soon"],
] as const;

const steps = [
  { title: "Upload the work", body: "Add screenshots, images or PDFs to a project." },
  { title: "Send one link", body: "Your client opens it and pins comments on the work. No sign-up." },
  { title: "Move it to Done", body: "Track each comment on the Review Board until it’s signed off." },
];

const chat = [
  { tag: "“Which button do you mean?”", icon: "pin", title: "The pin is on the button", body: "The comment sits on the thing it’s about." },
  { tag: "Screenshots lost between messages", icon: "list", title: "Every file in one project", body: "Comments stay next to the file they’re about." },
  { tag: "“Did we fix that one?”", icon: "clock", title: "A status for each comment", body: "Move it across the Review Board until it’s Done." },
  { tag: "Team notes sent to the client by mistake", icon: "chat", title: "Internal notes", body: "On Solo and Studio, keep them hidden from the client." },
] as const;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const faqs = [
  {
    q: "Is there a lifetime deal?",
    a: `Yes. ${offer.name} is ${inr(offer.inr)} ($${offer.price}) once, ${offer.spots} seats, with a ${offer.setup}. Studio forever is ${inr(offer.studioInr)} ($${offer.studioPrice}) once for up to ${offer.studio.members} people, ${offer.studioSpots} seats, with a ${offer.studioSetup}.`,
  },
  { q: "How do I pay?", a: "Book by email and we reply with the UPI details. Outside India, ask in your email and we’ll arrange it." },
  { q: "When does live website commenting arrive?", a: "It arrives with our Chrome extension, included for founders at no extra cost. Today you can already collect feedback on screenshots, images and PDFs, and clients comment without signing up." },
  { q: "Can I get a refund?", a: `Yes. ${offer.name} and Studio forever seats have a 7-day full refund.` },
  { q: "Can I switch plans later?", a: "Yes. Start free today and move to Solo or Studio when monthly plans open." },
  { q: "Do my clients need an account?", a: "Your clients comment without one: send them a guest link for images and PDFs." },
];

/** A two-way switch made of radios, so the prices change with CSS alone. */
function Toggle({ name, options }: { name: string; options: [string, string][] }) {
  return (
    <fieldset className="flex rounded-full bg-[#f0f0f0] p-1">
      <legend className="sr-only">{name}</legend>
      {options.map(([id, label], i) => (
        <label key={id} className="cursor-pointer rounded-full px-5 py-2 text-sm font-medium text-ink-soft has-[:checked]:bg-white has-[:checked]:text-ink has-[:checked]:shadow-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric">
          <input type="radio" name={name} id={id} defaultChecked={i === 0} className="sr-only" />
          {label}
        </label>
      ))}
    </fieldset>
  );
}

function Money({ inr, usd }: { inr: number; usd: number }) {
  return (
    <>
      <span className="group-has-[#usd:checked]/prices:hidden">₹{inr.toLocaleString("en-IN")}</span>
      <span className="hidden group-has-[#usd:checked]/prices:inline">${usd}</span>
    </>
  );
}

// The FAQ as structured data, built from the same text the page shows.
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: `${siteUrl}/pricing`,
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function PricingPage() {
  const photo = photos.reviewer;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, faqLd]) }} />
      <Band labelledBy="pricing-title" className="!pt-10 sm:!pt-16">
        <div className="flex flex-col items-center text-center">
          <Label>Pricing</Label>
          <Display as="h1" id="pricing-title" lead="Pay for your projects," rest="not your clients." stack className="hero-words mt-6" />
          <div className="hero-rise mt-8 flex flex-col items-center [--d:500ms]">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">
              {offer.name} · {offer.spots} seats
            </p>
            <p className="mt-3 max-w-xl text-[1.125rem] text-ink">
              Everything in Solo, for as long as {brand} runs.{" "}
              <span className="whitespace-nowrap">₹{offer.inr.toLocaleString("en-IN")} / ${offer.price} once.</span>
            </p>
            <p className="mt-2 text-sm text-ink-soft">7-day full refund · {offer.setup}</p>
          </div>
          <div className="hero-rise mt-8 flex flex-wrap items-center justify-center gap-4 [--d:650ms]">
            {claim ? (
              <a href={claim} className="group inline-flex items-center gap-1 rounded-full transition-transform active:scale-[0.97]">
                <span className="flex h-12 items-center rounded-full bg-ink px-6 text-[0.9375rem] font-medium text-white transition-colors group-hover:bg-black">
                  {offer.cta}
                </span>
                <span aria-hidden className="grid size-12 place-items-center rounded-full bg-ink text-white transition-[background-color,transform] group-hover:rotate-45 group-hover:bg-black">
                  <ArrowUpRightIcon size={16} />
                </span>
              </a>
            ) : (
              <span aria-disabled="true" className="inline-flex h-12 cursor-not-allowed items-center rounded-full border border-dashed border-ink/25 px-6 text-[0.9375rem] font-medium text-ink-soft">
                Payment opens soon
              </span>
            )}
            <a
              href={startFree ?? "#plans"}
              className="inline-flex h-12 items-center rounded-full border border-ink/15 px-6 text-[0.9375rem] font-medium text-ink transition-[background-color,transform] hover:bg-ink/[0.04] active:scale-[0.97]"
            >
              Start free
            </a>
          </div>
        </div>
        <Preview caption="Example of pinned feedback on an invented site." />
      </Band>

      <Band labelledBy="who-title" className="!pt-0" plain>
        <Reveal>
          <Head label="Who it’s for" id="who-title" lead="Every client," rest="one clear list.">
            <SecondaryLink href="#plans">See plans</SecondaryLink>
          </Head>
        </Reveal>
        <Reveal inset="12%">
          <ul className="stagger mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((c) => (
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

      <Band id="includes" labelledBy="includes-title" className="!pt-0" plain>
        <div className="rounded-3xl bg-[#f2f2f2] p-6 sm:p-12 lg:p-16">
          <Reveal>
            <Label>Every plan</Label>
            <Display id="includes-title" lead="Feedback you can" rest="act on." className="mt-6" />
          </Reveal>
          <Reveal inset="12%">
            <ul className="stagger mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {included.map((g) => (
                <li key={g.title} className={`flex min-h-56 flex-col justify-between gap-10 rounded-3xl bg-white p-6 ${g.place}`}>
                  <Icon name={g.icon} />
                  <div>
                    <h3 className={type.title}>{g.title}</h3>
                    <p className="mt-2 text-[0.9375rem] text-ink-soft">{g.body}</p>
                  </div>
                </li>
              ))}
              <li className="flex min-h-56 flex-col justify-between gap-10 rounded-3xl bg-gradient-to-br from-white via-white to-blue-soft p-6 shadow-[0_32px_64px_-32px_rgba(8,13,53,0.35)] sm:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-start-1">
                <Icon name="person" />
                <div>
                  <p className="text-[3rem] font-medium leading-none tracking-[-0.04em] text-ink">Free</p>
                  <p className="mt-2 text-[0.9375rem] text-ink-soft">for every client you invite.</p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </Band>

      <Band id="plans" labelledBy="plans-title" className="group/prices !pt-0" plain>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <Label>Plans</Label>
            <Display id="plans-title" lead="Plans that fit" rest="your work." className="mt-6" />
            <p className="mt-6 max-w-md text-[1.0625rem] text-ink-soft">Free and founding lifetime seats are on sale now. Monthly plans open at launch.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Toggle name="billing" options={[["monthly", "Monthly"], ["yearly", "Yearly, 2 months free"]]} />
              <Toggle name="currency" options={[["inr", "Rupees"], ["usd", "Dollars"]]} />
            </div>
          </div>
        </Reveal>
        <Reveal inset="12%">
          <ul className="stagger mt-12 grid gap-3 lg:grid-cols-3">
            {plans.map((p) => {
              const dark = p.name === "Solo";
              const soft = dark ? "text-white/70" : "text-ink-soft";
              const big = `tnum text-[2.75rem] font-medium leading-none tracking-[-0.04em] ${dark ? "text-white" : "text-ink"}`;
              return (
                <li key={p.name} className={`flex flex-col rounded-2xl p-6 sm:p-8 ${dark ? "bg-ink shadow-[0_40px_80px_-32px_rgba(8,13,53,0.55)] lg:-my-4 lg:py-12" : "bg-[#f2f2f2]"}`}>
                  <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                    <h3 className={`${type.title} ${dark ? "!text-white" : ""}`}>{p.name}</h3>
                    {p.badge && <span className="rounded-full bg-electric px-3 py-1 text-xs font-medium text-white">{p.badge}</span>}
                  </div>
                  <p className={`mt-2 min-h-10 text-sm ${soft}`}>
                    {p.text}
                  </p>
                  <div className={`mt-12 border-t pt-6 ${dark ? "border-white/15" : "border-ink/10"}`}>
                    <div className="group-has-[#yearly:checked]/prices:hidden">
                      <p className={big}><Money inr={p.inr} usd={p.usd} /></p>
                      <p className={`mt-2 text-sm ${soft}`}>{p.badge ? "per month, at launch" : "free to start"}</p>
                    </div>
                    <div className="hidden group-has-[#yearly:checked]/prices:block">
                      <p className={big}><Money inr={p.inr * 10} usd={p.usd * 10} /></p>
                      <p className={`mt-2 text-sm ${soft}`}>{p.badge ? "per year, at launch" : "free to start"}</p>
                    </div>
                  </div>
                  <p className={`mt-6 text-xs font-medium uppercase tracking-[0.1em] ${dark ? "text-white/60" : "text-ink-faint"}`}>Works today</p>
                  <ul className={`mt-3 space-y-3 text-[0.9375rem] ${dark ? "text-white/85" : "text-ink-soft"}`}>
                    {p.gets.map((g) => (
                      <li key={g} className="flex items-start gap-3">
                        <span className={`mt-1 grid size-4 shrink-0 place-items-center rounded-full ${dark ? "bg-white text-ink" : "bg-ink text-white"}`}>
                          <CheckIcon size={10} aria-hidden />
                        </span>
                        {g}
                      </li>
                    ))}
                  </ul>
                  {p.soon.length > 0 && (
                    <p className={`mt-4 text-[0.9375rem] ${soft}`}>Arriving soon · included for founders: {p.soon.join(", ").toLowerCase()}.</p>
                  )}
                  <div className="mt-auto pt-12">
                    {p.name === "Solo" && (
                      <p className={`mb-3 text-center text-xs ${soft}`}>
                        <a href={claim ?? undefined} className="underline underline-offset-4">
                          Or get Solo forever: <Money inr={offer.inr} usd={offer.price} /> once
                        </a>
                      </p>
                    )}
                    {p.name === "Studio" && (
                      <p className={`mb-3 text-center text-xs ${soft}`}>
                        <a href={claimStudio ?? undefined} className="underline underline-offset-4">
                          Or get Studio forever: <Money inr={offer.studioInr} usd={offer.studioPrice} /> once, {offer.studioSpots} seats
                        </a>
                        <span className="mt-1 block">7-day full refund · {offer.studioSetup} · live website review included when it launches</span>
                      </p>
                    )}
                    <BookButton href={p.badge ? "#list" : startFree} label={p.cta} dark={dark} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Band>

      <Band labelledBy="compare-title" className="!pt-0" plain>
        <Reveal>
          <Head label="Compare" id="compare-title" lead="Every plan," rest="side by side.">
            A founding lifetime seat gives you the Solo or the Studio column.
          </Head>
        </Reveal>
        <Reveal inset="12%">
          <div className="relative mt-12 overflow-x-auto rounded-3xl bg-white ring-1 ring-black/5" tabIndex={0} role="region" aria-label="Plan comparison">
            <table className="w-full min-w-[40rem] text-left text-[0.9375rem]">
              <thead>
                <tr className="border-b border-rule text-ink">
                  {["Feature", "Free", "Solo", "Studio", "Status"].map((h) => (
                    <th key={h} scope="col" className="px-6 py-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([feature, ...cells]) => (
                  <tr key={feature} className="border-b border-rule last:border-b-0">
                    <th scope="row" className="px-6 py-4 font-normal text-ink">{feature}</th>
                    {cells.map((c, i) => (
                      <td key={i} className="px-6 py-4 text-ink-soft">
                        {c === true ? (
                          <><CheckIcon size={16} aria-hidden className="text-ink" /><span className="sr-only">Included</span></>
                        ) : c === false ? (
                          <><span aria-hidden>–</span><span className="sr-only">Not included</span></>
                        ) : (
                          c
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Band>

      <Band labelledBy="steps-title" className="!pt-0" plain>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Label>How it works</Label>
            <Display id="steps-title" lead="From upload to" rest="sign-off, step by step." stack className="mt-6" />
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

      <Band labelledBy="chat-title" className="!pt-0" plain>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Label>Why not chat?</Label>
            <Display id="chat-title" lead="Screenshots in chat" rest="get lost." stack className="mt-6" />
            <p className="mt-6 max-w-sm text-[1.0625rem] text-ink-soft">WhatsApp is great for talking. Margin keeps track of what still needs fixing.</p>
          </Reveal>
          <Reveal inset="12%">
            <ul className="stagger grid gap-4">
              {chat.map((c) => (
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

      <Band id="list" labelledBy="list-title" className="!pt-0">
        <div className="grid gap-8 rounded-3xl bg-[#f2f2f2] p-6 sm:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Label>Monthly plans</Label>
            <h2 id="list-title" className={`mt-4 ${type.rowTitle}`}>Get an email when Solo and Studio open.</h2>
          </div>
          <WaitlistForm source="v2-early-access" onCard />
        </div>
      </Band>

      <Band labelledBy="faq-title" className="!pt-0" plain>
        <Reveal>
          <Head label="Questions" id="faq-title" lead="Before you pay," rest="good to know.">
            Anything else? Ask in your email and you’ll get a straight answer.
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
            <Label tone="dark">{offer.name}</Label>
            <Display id="end-title" tone="dark" lead="Pay once," rest="keep it." stack className="mt-6" />
            <p className="mt-6 max-w-md text-base text-white/80">{inr(offer.inr)} or ${offer.price}, {offer.spots} seats, {offer.refund.toLowerCase()}</p>
            <CtaPair tone="dark" className="mt-10 justify-center" />
          </div>
        </Abstract>
      </Band>
    </>
  );
}
