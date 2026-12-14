import type { Metadata } from "next";
import { Closing } from "@/components/v2/Closing";
import { Faq, GetStarted, Trust, WhoItsFor } from "@/components/v2/sections/Closing";
import { Collaboration, HowItWorks, ReviewBoardDemo } from "@/components/v2/sections/Middle";
import { Features, Hero, ReviewTypes, WhyMargin } from "@/components/v2/sections/Opening";
import { jsonLd } from "@/lib/jsonLd";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/",
  "Margin: website feedback tool for client reviews",
  "Pay for your projects, not your clients. Pin feedback on website screenshots, images and PDFs. A website feedback tool from India, free to start.",
  true,
);

/*
 * No FAQPage schema: Google now shows FAQ rich results only for authoritative government and health sites,
 * so it would add markup without benefit. The FAQ answers are still in the server-rendered HTML.
 */
export default function V2Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <WhyMargin />
      <ReviewTypes />
      <Features />
      <HowItWorks />
      <Collaboration />
      <ReviewBoardDemo />
      <WhoItsFor />
      <Trust />
      <GetStarted />
      <Faq />
      <Closing />
    </>
  );
}
