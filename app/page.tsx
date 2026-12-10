import type { Metadata } from "next";
import { Closing } from "@/components/v2/Closing";
import { Faq, GetStarted, Trust, WhoItsFor } from "@/components/v2/sections/Closing";
import { Collaboration, HowItWorks, ReviewBoardDemo } from "@/components/v2/sections/Middle";
import { Features, Hero, ReviewTypes, WhyMargin } from "@/components/v2/sections/Opening";
import { jsonLd } from "@/lib/jsonLd";

const title = "Margin — Visual Feedback & Website Review Platform";
const description =
  "Review websites, web apps, mobile apps, images and PDFs with Margin. Pin contextual feedback, collaborate with clients and manage every review in one workspace.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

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
