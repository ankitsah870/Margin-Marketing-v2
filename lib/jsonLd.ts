/** Structured data for search engines. It must say what the pages say. */
import { offer } from "@/content/offer";
import { siteUrl as base } from "./site";

const lifetime = (name: string, price: number, priceCurrency: "INR" | "USD") => ({ "@type": "Offer", name, price, priceCurrency, url: `${base}/pricing` });

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${base}/#org`, name: "Margin", url: base, logo: `${base}/icon.svg` },
    { "@type": "WebSite", "@id": `${base}/#site`, name: "Margin", url: base, publisher: { "@id": `${base}/#org` } },
    {
      "@type": "SoftwareApplication",
      name: "Margin",
      url: base,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Visual feedback tool for live websites, web apps, mobile apps, images and PDFs. Pin comments to the work, keep team notes private and track every change to done.",
      publisher: { "@id": `${base}/#org` },
      offers: [
        lifetime("Free", 0, "INR"),
        lifetime(offer.name, offer.inr, "INR"),
        lifetime(offer.name, offer.price, "USD"),
        lifetime("Studio forever", offer.studioInr, "INR"),
        lifetime("Studio forever", offer.studioPrice, "USD"),
      ],
    },
  ],
};
