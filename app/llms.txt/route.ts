import { tagline } from "@/content/brand";
import { offer } from "@/content/offer";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** A short plain-text product summary for AI search tools. */
export function GET() {
  return new Response(`# Margin

${tagline} Margin is a visual feedback tool: pin comments on live websites, web apps, mobile apps, images and PDFs, keep internal notes private and track every fix to done—with unlimited client guests and no client account needed.

## Pricing
- Free: 1 active project, unlimited client guests, no card.
- ${offer.name}: ₹${offer.inr} / $${offer.price} once, ${offer.spots} seats, ${offer.refund}
- Studio forever: ₹${offer.studioInr} / $${offer.studioPrice} once, up to ${offer.studio.members} people, ${offer.studioSpots} seats.
- Monthly Solo (₹${offer.solo.inr} / $${offer.solo.usd}) and Studio (₹${offer.studio.inr} / $${offer.studio.usd}) open at launch.

## How reviews are set up
- Ask for access or claim a seat to receive your workspace invite plus the live-site browser tool (sent directly until our Chrome Web Store listing is live) and Android in-app kit; images and PDFs work straight in the browser via guest links.

## Pages
- ${siteUrl}/product
- ${siteUrl}/use-cases
- ${siteUrl}/pricing
`);
}
