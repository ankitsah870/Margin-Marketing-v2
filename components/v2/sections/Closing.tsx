import Link from "next/link";
import type { AudienceSlug } from "@/content/audiences";
import { ArrowUpRightIcon, ChevronDownIcon, LockIcon } from "../../icons";
import { CtaPair } from "../../CtaPair";
import { PhotoCard } from "../../ui";
import { offer } from "@/content/offer";
import { Abstract, Band, Display, Label, SecondaryLink, shots, type } from "../kit";

/* ---------- 09 Who it’s for ---------- */

const audiences: { slug: AudienceSlug; name: string; body: string }[] = [
  { slug: "agencies", name: "Agencies", body: "Keep feedback organised across multiple client projects, websites and visual deliverables." },
  { slug: "freelancers", name: "Freelancers", body: "Give clients a clear way to review your work and communicate changes without scattered conversations." },
  { slug: "design-teams", name: "Design teams", body: "Collect visual feedback on websites, app screens and design files while keeping internal discussions organised." },
  { slug: "product-teams", name: "Product teams", body: "Review digital experiences, identify issues and manage feedback through resolution." },
];

/** Four real photos, each with its audience underneath. */
export function WhoItsFor() {
  return (
    <Band id="use-cases" labelledBy="who-title">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Label>Who it’s for</Label>
          <Display id="who-title" lead="Built for people" rest="who care about the details." className="mt-6 max-w-[20ch]" />
        </div>
        <SecondaryLink href="/use-cases">All use cases</SecondaryLink>
      </div>
      <ul className="stagger mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map((a, i) => (
          <li key={a.slug}>
            <Link href={`/use-cases#${a.slug}`} className="group block">
              <PhotoCard
                photo={shots[a.slug]}
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                className={`!rounded-2xl ${i % 2 ? "aspect-[4/5]" : "aspect-[4/4.4]"}`}
              />
              <h3 className={`mt-6 flex items-baseline justify-between gap-4 ${type.title}`}>
                {a.name}
                <ArrowUpRightIcon size={16} aria-hidden className="text-ink-faint transition-transform duration-300 group-hover:rotate-45 group-hover:text-electric" />
              </h3>
              <p className="mt-4 text-[0.9375rem] text-ink-soft">{a.body}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Band>
  );
}

/* ---------- 10 Trust and privacy ---------- */

const principles = [
  { title: "Internal notes stay internal", body: "Notes marked internal are visible to your team only, kept apart from client-visible comments." },
  { title: "Clients see what you share", body: "Your client sees the comments shared with them and can reply in those threads." },
  { title: "You choose when a review runs", body: "A live review starts only when you turn it on, and you can pause, resume or end it at any time." },
  { title: "Only on the work you share", body: "You see which workspace is active and keep feedback strictly on the sites, apps and files you choose." },
];

/** Heading on the left, numbered principles on the right: a list, not a box. */
export function Trust() {
  return (
    <Band id="trust" labelledBy="trust-title">
      {/* The label has its own row, so the heading's capitals and the first principle's start level. */}
      <div className="grid lg:grid-cols-[1fr_1.1fr] lg:gap-x-20">
        <div className="lg:col-span-2">
          <Label>Built around context and control</Label>
        </div>
        <div className="mt-8">
          <Display id="trust-title" lead="Your feedback stays" rest="where it belongs." className="max-w-[14ch] [text-box:trim-start_cap_alphabetic]" />
          <p className="mt-8">
            <SecondaryLink href="/privacy">Read the privacy policy</SecondaryLink>
          </p>
        </div>
        <ol className="mt-12 self-start lg:mt-8">
          {principles.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[1fr_auto] gap-6 border-t border-rule py-6 first:border-t-0 first:pt-0 last:pb-0">
              <div>
                <h3 className={`flex items-center gap-2 ${type.title}`}>
                  {i === 0 && <LockIcon size={14} className="text-ink-faint" />}
                  <span className="[text-box:trim-both_cap_alphabetic]">{p.title}</span>
                </h3>
                <p className="mt-4 max-w-md text-[0.9375rem] text-ink-soft">{p.body}</p>
              </div>
              <span className="tnum text-sm text-ink-faint [text-box:trim-both_cap_alphabetic]">{String(i + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ol>
      </div>
    </Band>
  );
}

/* ---------- 11 Get started ---------- */

const startSteps = [
  { title: "Create a project", body: "Add the live website, web app, mobile app, image or PDF you want reviewed." },
  { title: "Ask for access or claim a seat", body: "Write in once and we set up your workspace with everything needed for your team and clients." },
  { title: "Collect and close feedback", body: "Clients pin what needs changing with no account required, and you move each note to Done." },
];

/** The dark blue artwork as the stage: heading and button on one side, the steps on a white panel. */
export function GetStarted() {
  return (
    <Band id="get-started" labelledBy="start-title">
      <Abstract art="deep" sizes="100vw" className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16 lg:p-14">
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="relative">
          <Label tone="dark">Get started</Label>
          <Display id="start-title" tone="dark" lead="Your next review" rest="starts with a project." className="mt-6 max-w-[14ch]" />
          <div className="mt-10">
            <CtaPair tone="dark" />
          </div>
        </div>
        <ol className="stagger relative divide-y divide-rule rounded-3xl bg-white/90 px-6 backdrop-blur sm:px-8">
          {startSteps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6">
              <span className="tnum pt-1 text-sm font-medium text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className={type.title}>{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Abstract>
    </Band>
  );
}

/* ---------- 12 FAQ ---------- */

/** Answers state only what Margin does today; links point to the part of the site that shows it. */
export const faqs: { q: string; a: string; link?: { href: string; label: string } }[] = [
  {
    q: "What is Margin?",
    a: "Margin is a visual feedback workspace. Your team and your clients click the exact spot on a live website, web app, mobile app, image or PDF, discuss changes in threads and track each one until it’s Done.",
  },
  {
    q: "What can I review with Margin?",
    a: "Live websites, web apps, mobile app builds, images and PDFs—all with the same numbered pins, private team notes and Review Board.",
    link: { href: "/product", label: "See every review type" },
  },
  {
    q: "How does website feedback work?",
    a: "Open your live site, click the exact spot you want changed and write a note—each pin stays attached to that page element with its own thread, while the Review Board tracks it to Done.",
    link: { href: "/product#websites", label: "Website reviews" },
  },
  {
    q: "How are live reviews set up once I ask for access?",
    a: "When you ask for access or claim a seat, we send your workspace invite along with everything needed to start: a lightweight browser review tool for live websites and web apps (sent directly until our Chrome Web Store listing is live), our Android in-app kit for mobile builds, and zero-install guest links for images and PDFs.",
  },
  {
    q: "Can I review web applications and dashboards?",
    a: "Yes. Reviewers pin comments straight onto live charts, tables, filters and forms, and every note lands on the same Review Board.",
    link: { href: "/product#web-apps", label: "Web app reviews" },
  },
  {
    q: "Can I review mobile applications?",
    a: "Yes. Testers send pinned visual feedback straight from your live Android app build to your Review Board without taking and sending manual screenshots.",
    link: { href: "/product#mobile-apps", label: "Mobile app reviews" },
  },
  {
    q: "Can I review images and PDFs?",
    a: "Yes. Upload an image and reviewers pin comments to the exact area they mean. In PDFs, comments point to specific areas on specific pages, with nothing to install.",
    link: { href: "/product#images", label: "Image and PDF reviews" },
  },
  {
    q: "Do my clients need a Margin account?",
    a: "No. Clients never pay or create an account—they review images and PDFs through a single guest link, and live websites using the review setup we include when you onboard.",
  },
  {
    q: "Can clients see internal notes?",
    a: "Internal notes are for your team only. Clients see the comments you share with them.",
    link: { href: "/#collaboration", label: "Team and client views" },
  },
  {
    q: "How does the Review Board work?",
    a: "Every comment from every project lands on one board with four columns: To do, In progress, In review and Done. Move comments as work happens and filter by project, source or status.",
    link: { href: "/#review-board", label: "See the Review Board" },
  },
  {
    q: "How do I get started with Margin?",
    a: `Ask for free access (one project and unlimited client guests, no card needed) or claim a founding lifetime seat for ₹${offer.inr.toLocaleString("en-IN")} ($${offer.price}). Write in once and we’ll send your login and onboarding setup.`,
    link: { href: "/pricing", label: "See pricing" },
  },
];

export function Faq() {
  return (
    <Band id="faq" labelledBy="faq-title">
      {/* Same as Trust: the heading's capitals and the first question's start level. */}
      <div className="grid lg:grid-cols-[1fr_1.6fr] lg:gap-x-12">
        <div className="lg:col-span-2">
          <Label>Questions</Label>
        </div>
        <div className="mt-8">
          <Display id="faq-title" lead="Good to know" rest="before your next review." className="max-w-[11ch] [text-box:trim-start_cap_alphabetic]" />
        </div>
        {/* Native <details>: keyboard accessible, and every answer is in the HTML for search engines. */}
        <div className="stagger mt-12 self-start lg:mt-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-rule first:border-t-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-8 group-first:pt-0 [&::-webkit-details-marker]:hidden">
                <h3 className={`${type.title} [text-box:trim-both_cap_alphabetic]`}>{f.q}</h3>
                <ChevronDownIcon size={18} aria-hidden className="-my-1 shrink-0 text-ink-faint transition-transform duration-300 group-open:rotate-180" />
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

