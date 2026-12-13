import { brand } from "./brand";

/**
 * The founding lifetime offer (approved by Ankit, 2026-12-14). Every line here is a commitment to buyers.
 * Change it here and every page updates.
 */
export const offer = {
  name: "Founding lifetime",
  cta: "Claim lifetime seat",
  price: 49,
  inr: 3999,
  spots: 50,
  who: "Pay once in rupees, not every month in dollars. 50 seats.",
  includes: [
    {
      key: "lifetime",
      title: `${brand} for as long as it runs`,
      body: "Projects, guest links, pins on images and PDFs, and the Review Board.",
    },
    {
      key: "today",
      title: "Live website review, when it launches",
      body: "Free for founding seats once the Chrome extension is out. It isn’t available today.",
    },
    {
      key: "setup",
      title: "Setup call",
      body: "20 minutes to set up your first project and invite your client together.",
    },
  ],
  refund: "7-day full refund.",
  riskReversal: "Not ready to pay? Join the free early access list instead.",
  shortTerms: "Founding lifetime: pay once. 50 seats.",
} as const;
