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
    lede: "Today: upload screenshots of your pages and pin comments to them. Arriving soon with the Chrome extension: pin comments on the live site itself.",
    stageCaption:
      "Arriving soon with the extension: pins attach to page elements on the live site, so a comment about the pricing card stays on the pricing card.",
    linkLabel: "More on website reviews",
    points: [
      {
        title: "Comment on the real page",
        body: "With the extension, arriving soon: open the site, start a review from the extension and click the element you want to talk about. A numbered pin marks the spot.",
      },
      {
        title: "Threads, not message chains",
        body: "Every pin has its own thread. Replies stay with the element they are about, not buried in an inbox.",
      },
      {
        title: "Pick up where you left off",
        body: "With the extension, arriving soon: start, resume or end a review from its popup. Your pins are waiting when you come back.",
      },
    ],
    railNote: "Arriving soon: live website comments through the Chrome extension.",
  },
  {
    slug: "web-apps",
    tab: "Web apps",
    title: "Web app & dashboard reviews",
    lede: "Today: review screenshots of your web app screen by screen. Comments on the live app are arriving soon. Pin comments to the exact chart, table, filter or form that needs work.",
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
    railNote: "Supported setups for web app and dashboard reviews will be listed here before launch.",
  },
  {
    slug: "mobile-apps",
    tab: "Mobile apps",
    title: "Mobile app reviews",
    lede: "Upload screenshots of your app screens, point at the exact area that needs work, and keep every comment with its screen.",
    stageCaption:
      "Each comment is pinned to a spot on a specific screen, so “the button on the login screen” never needs explaining again.",
    linkLabel: "More on mobile app reviews",
    points: [
      {
        title: "Feedback per screen",
        body: "Comments belong to the screen they are about. Move between screens without losing track of what was said where.",
      },
      {
        title: "Point at the problem",
        body: "Place a pin on the exact area that needs improvement, then describe it in a thread your team can reply to.",
      },
      {
        title: "App feedback, organised",
        body: "App comments land on the same Review Board as everything else, with the same statuses from To do to Done.",
      },
    ],
    railNote: "Supported devices and capture steps for app reviews will be listed here before launch.",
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
