import { brand } from "./brand";

/**
 * The founding lifetime offer (Ankit's plan, 2026-12-13). Every line here is a commitment to buyers.
 * Change it here and every page updates.
 */
export const offer = {
  name: "Founding lifetime",
  cta: "Get lifetime access",
  price: 49,
  spots: 50,
  inr: 3999,
  who: `Founding plan for as long as ${brand} runs, one payment, no monthly fee. 50 seats.`,
  includes: [
    {
      key: "lifetime",
      title: "Pay once",
      body: "$49 or ₹3,999, one time. No monthly fee.",
    },
    {
      key: "today",
      title: "Image and PDF review today",
      body: "Live website review is coming with the Chrome extension. It isn’t available today.",
    },
    {
      key: "setup",
      title: "First-review setup call",
      body: "20 minutes to set up your first project and invite your client together.",
    },
  ],
  refund: "7-day full refund, no questions.",
  riskReversal: "Not ready to pay? Join the free early access list instead.",
  shortTerms: "Founding lifetime: pay $49 once. 50 seats.",
} as const;
