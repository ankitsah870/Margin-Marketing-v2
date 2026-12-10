import type { ReviewTypeSlug } from "./reviewTypes";

export type AudienceSlug = "agencies" | "freelancers" | "design-teams" | "product-teams";

export type Audience = {
  slug: AudienceSlug;
  name: string;
  summary: string;
  title: string;
  lede: string;
  before: string[];
  helps: { title: string; body: string }[];
  reviewTypes: ReviewTypeSlug[];
};

export const audiences: Audience[] = [
  {
    slug: "agencies",
    name: "Agencies",
    summary: "Manage feedback across every client project, website and design deliverable.",
    title: "Margin for agencies",
    lede: "Many clients, many projects, one place where all their feedback lands. Keep your team’s conversations private and show clients only what they need to see.",
    before: [
      "Client feedback arrives by email, WhatsApp and screenshots.",
      "Account managers translate vague notes for designers.",
      "Internal discussion leaks into client threads.",
      "Nobody can say which changes are still open.",
    ],
    helps: [
      {
        title: "One board for every client",
        body: "The Review Board shows feedback from all your projects. Filter by project, status or source.",
      },
      {
        title: "Internal notes stay internal",
        body: "Discuss scope, pricing or tricky clients in internal notes. Clients only see shared comments.",
      },
      {
        title: "Client access per project",
        body: "Share the projects each client needs, and nothing else.",
      },
    ],
    reviewTypes: ["websites", "web-apps", "mobile-apps", "images", "pdfs"],
  },
  {
    slug: "freelancers",
    name: "Freelancers",
    summary: "Give clients a clear way to review your work and ask for changes.",
    title: "Margin for freelancers",
    lede: "Send one link instead of explaining how to give feedback. Your client pins comments on the work, and you see exactly what to change.",
    before: [
      "“Can you make it pop more?” with no idea where.",
      "Feedback split between email and chat.",
      "Rounds of changes with no record of what was agreed.",
    ],
    helps: [
      {
        title: "Feedback with a location",
        body: "Every comment is pinned to the spot it is about, so you spend less time asking what the client meant.",
      },
      {
        title: "A record of every round",
        body: "Activity history shows who said what and when a change was marked done.",
      },
      {
        title: "Looks professional",
        body: "Clients get a tidy review space for their project instead of a pile of attachments.",
      },
    ],
    reviewTypes: ["websites", "web-apps", "mobile-apps", "images", "pdfs"],
  },
  {
    slug: "design-teams",
    name: "Design teams",
    summary: "Collect visual feedback on websites, web apps, mobile screens and design files.",
    title: "Margin for design teams",
    lede: "Review websites, web apps, mobile screens, images and PDFs in one consistent workspace. Critique in context and keep the decisions next to the design.",
    before: [
      "Critique notes live in a doc nobody reopens.",
      "Stakeholder feedback comes in five formats.",
      "Decisions get lost between rounds.",
    ],
    helps: [
      {
        title: "Same flow for every format",
        body: "Pins, threads and statuses work the same on a website, an app screen, an image or a PDF.",
      },
      {
        title: "Talk it through in the thread",
        body: "Reply on the comment itself, so the reasoning stays with the pixel it is about.",
      },
      {
        title: "See what is still open",
        body: "Move comments from To do to Done and know what is left before handoff.",
      },
    ],
    reviewTypes: ["websites", "web-apps", "mobile-apps", "images", "pdfs"],
  },
  {
    slug: "product-teams",
    name: "Product teams",
    summary: "Review web apps, dashboards and mobile apps, and follow every issue through to resolution.",
    title: "Margin for product teams",
    lede: "Review the web apps, dashboards and mobile apps you are building, flag issues where they appear, and follow every comment until it is resolved.",
    before: [
      "Review comments scattered across chat threads.",
      "Screenshots without enough context to act on.",
      "No shared view of what is pending, in progress or done.",
    ],
    helps: [
      {
        title: "Context included",
        body: "A comment on a page element or app screen shows exactly where the issue is.",
      },
      {
        title: "A clear review workflow",
        body: "To do, In progress, In review, Done. Everyone can see where each comment stands.",
      },
      {
        title: "Overview at a glance",
        body: "The overview dashboard shows feedback status, recent activity and items that need attention.",
      },
    ],
    reviewTypes: ["web-apps", "mobile-apps", "websites", "pdfs"],
  },
];

export function getAudience(slug: string) {
  return audiences.find((a) => a.slug === slug);
}
