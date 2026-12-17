export type ReviewTypeSlug = "websites" | "web-apps" | "mobile-apps" | "images" | "pdfs";

export type ReviewType = {
  slug: ReviewTypeSlug;
  tab: string;
  title: string;
  lede: string;
  stageCaption: string;
  linkLabel: string;
  points: { title: string; body: string }[];
  railNote: string;
};

export const reviewTypes: ReviewType[] = [
  {
    slug: "websites",
    tab: "Websites",
    title: "Website reviews",
    lede: "Clients click the exact spot on your live page and leave a pinned note—no client account needed.",
    stageCaption:
      "Pins attach to real elements on the live site, so a comment about the pricing card stays on the pricing card.",
    linkLabel: "More on website reviews",
    points: [
      {
        title: "Comment on the real page",
        body: "Start a review right on the live site and click the exact element you want to discuss. A numbered pin marks the spot.",
      },
      {
        title: "Threads, not message chains",
        body: "Every pin has its own thread. Replies stay with the element they are about, not buried in an inbox.",
      },
      {
        title: "Pick up where you left off",
        body: "Pause, resume or finish a review anytime. Your pinned comments stay anchored right where you left them.",
      },
    ],
    railNote: "Feedback stays attached to real page elements instead of drifting across emails and chats.",
  },
  {
    slug: "web-apps",
    tab: "Web apps",
    title: "Web app & dashboard reviews",
    lede: "Clients and teammates pin feedback straight onto live charts, tables, filters and forms—no client account needed.",
    stageCaption:
      "A comment about the revenue chart stays on the revenue chart, even on a dashboard with dozens of panels.",
    linkLabel: "More on web app reviews",
    points: [
      {
        title: "Feedback on busy screens",
        body: "Point at one chart, one table column or one button instead of describing where it is in a message.",
      },
      {
        title: "Organised by screen",
        body: "Comments belong to the screen they are about, so a long product review stays easy to follow.",
      },
      {
        title: "Tracked to done",
        body: "Web app comments land on the same Review Board as everything else, from To do to Done.",
      },
    ],
    railNote: "Built for staging and production web apps, dashboards and internal tools.",
  },
  {
    slug: "mobile-apps",
    tab: "Mobile apps",
    title: "Mobile app reviews",
    lede: "Testers tap the exact spot inside your live mobile build and send visual notes straight to your Review Board.",
    stageCaption:
      "Each comment is pinned to a spot on the app screen, so “the button on the login screen” never needs explaining again.",
    linkLabel: "More on mobile app reviews",
    points: [
      {
        title: "Live in-app feedback",
        body: "Reviewers capture and pin issues directly from the running app—no taking and emailing manual screenshots.",
      },
      {
        title: "Point at the problem",
        body: "Tap the exact area on screen and write what needs fixing. Sensitive password and card fields stay hidden automatically.",
      },
      {
        title: "App feedback, organised",
        body: "App comments land on the same Review Board as everything else, with the same statuses from To do to Done.",
      },
    ],
    railNote: "Designed for live Android builds—offline notes save on the phone and sync once connected.",
  },
  {
    slug: "images",
    tab: "Images",
    title: "Image reviews",
    lede: "Upload an image and let reviewers pin comments to the exact area they mean. Zoom in for detail, pan around, and keep every note in place.",
    stageCaption:
      "Pins keep their position as you zoom and pan, so a note about the shadow stays on the shadow.",
    linkLabel: "More on image reviews",
    points: [
      {
        title: "Pin to a pixel area",
        body: "Click anywhere on the image to leave a comment. The pin stays fixed to that spot.",
      },
      {
        title: "Zoom and pan",
        body: "Get close to the detail you are reviewing without losing the comments around it.",
      },
      {
        title: "Move between files",
        body: "Step through every image in a project and see its comments as you go.",
      },
    ],
    railNote: "Good for mockups, ad creative, photography and anything else that is a picture.",
  },
  {
    slug: "pdfs",
    tab: "PDFs",
    title: "PDF reviews",
    lede: "Comment on specific areas of specific pages. Proposals, brand guidelines and print layouts get feedback that points to the right line.",
    stageCaption:
      "Comments know which page they are on. Jump between pages and the right pins come with you.",
    linkLabel: "More on PDF reviews",
    points: [
      {
        title: "Page-specific feedback",
        body: "Each pin belongs to a page and a position, so “page 7, second paragraph” is just a click.",
      },
      {
        title: "Page navigation",
        body: "Move through long documents and see which pages still have open comments.",
      },
      {
        title: "Discussion threads",
        body: "Reply to a comment, add an internal note for your team, and mark it done when the change is in.",
      },
    ],
    railNote: "No more “see my comments in the attached PDF, version 4 final final”.",
  },
];

export function getReviewType(slug: string) {
  return reviewTypes.find((t) => t.slug === slug);
}
