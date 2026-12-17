import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { V2Footer } from "@/components/v2/Footer";
import { V2Nav } from "@/components/v2/Nav";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Margin: website feedback tool for client reviews",
    template: "%s | Margin",
  },
  description:
    "Pay for your projects, not your clients. Pin client feedback onto live websites, web apps, mobile apps, images and PDFs.",
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
};

const reloadToTop = `if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  scrollTo(0, 0);
  addEventListener("load", () => scrollTo(0, 0));
}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${serif.variable}`}>
      <head>
        {/* A reload always starts at the top: skip the browser's scroll restoration and any #section in the URL.
            Back/forward navigation keeps its normal behaviour. */}
        <script dangerouslySetInnerHTML={{ __html: reloadToTop }} />
      </head>
      <body className="min-h-dvh font-sans">
        <div className="v2 min-h-dvh bg-[#fafafa] text-[#111111]">
          <V2Nav />
          <main id="main">{children}</main>
          <V2Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
