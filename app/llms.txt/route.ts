import { tagline } from "@/content/brand";
import { offer } from "@/content/offer";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** A short plain-text product summary for AI search tools. */
export function GET() {
  return new Response(`# Margin

${tagline} Margin is a visual feedback tool: pin comments on website and app screenshots, images and PDFs, and track each one to done. Clients comment through a guest link without an account.

## Pricing
- Free: 1 active project, unlimited client guests, no card.
- ${offer.name}: ₹${offer.inr} / $${offer.price} once, ${offer.spots} seats, ${offer.refund}
- Studio forever: ₹${offer.studioInr} / $${offer.studioPrice} once, up to ${offer.studio.members} people, ${offer.studioSpots} seats.
- Monthly Solo (₹${offer.solo.inr} / $${offer.solo.usd}) and Studio (₹${offer.studio.inr} / $${offer.studio.usd}) open at launch.

## Arriving soon
- Comments on live websites with a Chrome extension, included for founders.

## Pages
- ${siteUrl}/product
- ${siteUrl}/use-cases
- ${siteUrl}/pricing
`);
}
