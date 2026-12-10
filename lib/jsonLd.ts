/** Structured data for search engines, shared by both sites' homepages. */
import { siteUrl as base } from "./site";


// Structured data for search engines. Facts only: no prices, ratings or user counts until they exist.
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
      operatingSystem: "Web, Chrome",
      description:
        "Visual feedback and review workspace for websites, web apps, dashboards, mobile apps, images and PDFs. Pin comments to the work, keep team notes private and track every change to done.",
      publisher: { "@id": `${base}/#org` },
    },
  ],
};
