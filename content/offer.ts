/**
 * The Founding 100 offer. Every line here is a commitment Margin has agreed to honour
 * (confirmed 2026-12-06). Change it here and every page updates.
 */
export const offer = {
  name: "The Founding 100",
  cta: "Join the Founding 100",
  spots: 100,
  who: "The first 100 agencies, freelancers, design teams and product teams to use Margin.",
  includes: [
    {
      key: "free",
      title: "Free early access",
      body: "Use Margin free for as long as early access runs.",
    },
    {
      key: "price",
      title: "Your price, locked for life",
      body: "When paid plans launch, your founding price never goes up.",
    },
    {
      key: "setup",
      title: "First-review setup call",
      body: "30 minutes with the Margin team to set up your first project and invite your client together.",
    },
  ],
  riskReversal: "No card needed. Export your feedback and leave whenever you want.",
  shortTerms: "Free during early access. Founding price locked for life. First 100 teams only.",
} as const;
