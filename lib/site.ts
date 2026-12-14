import type { Metadata } from "next";

/** The public address of the site: set NEXT_PUBLIC_SITE_URL to switch domains. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://margin-review.netlify.app";

/** One page's title, description, canonical and share cards. `title` gets " | Margin" added unless `absolute`. */
export function pageMeta(path: string, title: string, description: string, absolute = false): Metadata {
  const full = absolute ? title : `${title} | Margin`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Margin", title: full, description, url: path, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: full, description, images: ["/opengraph-image"] },
  };
}
