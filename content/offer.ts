import { brand } from "./brand";

/**
 * Every price and offer term on the site (approved by Ankit, 2026-12-14). Every line here is a commitment to buyers.
 * Change it here and every page updates.
 */
export const offer = {
  name: "Founding lifetime",
  cta: "Claim lifetime seat",
  price: 49,
  inr: 3999,
  spots: 50,
  setup: "20-minute setup call",
  // Monthly plans are shown with their price but not sold yet. Yearly is ten months' price.
  solo: { inr: 499, usd: 9 },
  studio: { inr: 1499, usd: 29, members: 5 },
  // The same lifetime offer for a team of up to 5.
  studioPrice: 149,
  studioInr: 11999,
  studioSpots: 20,
  studioSetup: "30-minute team setup call",
  who: "Pay once in rupees, not every month in dollars. 50 seats.",
  includes: [
    {
      key: "lifetime",
      title: `${brand} for as long as it runs`,
      body: "Projects, guest links, pins on images and PDFs, and the Review Board.",
    },
    {
      key: "today",
      title: "Live website, app & file reviews",
      body: "Collect pinned client feedback on live pages, apps, images and PDFs—all included at no extra cost.",
    },
    {
      key: "setup",
      title: "Setup call",
      body: "20 minutes to set up your first project and invite your client together.",
    },
  ],
  refund: "7-day full refund.",
  riskReversal: "Or ask for free access with one active project.",
  shortTerms: "Founding lifetime: pay once. 50 seats.",
} as const;
