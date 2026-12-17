import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";
import { art, shots } from "@/components/v2/kit";

const unsplashCredits = [...new Set([...Object.values(art), ...Object.values(shots)].map((a) => a.credit))].join(", ");

export const metadata: Metadata = pageMeta(
  "/privacy",
  "Privacy",
  "What Margin collects on this website and in the app, and how to delete your data.",
);

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy">
      <p>Margin is built to collect only what is needed to run visual reviews for your projects and clients.</p>
      <h2>What we collect in the product and extension</h2>
      <p>
        Margin saves your account name and email, the comments you write, images and PDFs you upload, and—only while
        you actively review a live website with the Chrome extension—a picture of the visible area when you pin a
        comment, the page address without query text, and the element you clicked. Typed form values, password fields
        and credit-card fields are masked automatically before leaving your browser or phone.
      </p>
      <h2>What we collect on this website</h2>
      <p>
        When you join our email list we store your email address and which page you signed up from. Booking is handled
        by email to ankitsah.design@outlook.com, and payment is made by UPI or bank transfer—never on this site.
      </p>
      <h2>Storage and data sharing</h2>
      <p>
        Workspace data is stored with Supabase and the web app runs on Vercel. Comments are visible only to the project
        owner, their team, and clients they invite. We never sell your data or use it for advertising.
      </p>
      <h2>Cookies &amp; local storage</h2>
      <p>
        The Margin app uses strictly necessary session cookies from Supabase so signed-in owners stay logged in. This
        marketing website does not set advertising or tracking cookies, and uses no session-replay tools. Your browser
        may remember non-personal display choices (such as your selected tab in interactive demos) while you browse.
      </p>
      <h2>Third-party services</h2>
      <p>
        Fonts are self-hosted on our own domain—no third-party font requests are sent to Google. We use Vercel Analytics
        for cookieless, aggregate traffic counts, Cloudflare Turnstile to block automated form spam when enabled, and
        Unsplash for editorial photography and artwork shown on this site (by {unsplashCredits}).
      </p>
      <h2>Age requirement</h2>
      <p>
        Margin is a business tool intended for people aged 18 and older. We do not knowingly collect personal
        information from anyone under 18.
      </p>
      <h2>Deleting your data</h2>
      <p>
        You can delete any project in Margin, or email ankitsah.design@outlook.com at any time to remove your email or
        workspace data. Every launch-update email includes an opt-out option.
      </p>
      <h2>Business contact, copyright takedowns &amp; grievances</h2>
      <p>
        Margin is operated by Ankit Sah (India). Because Margin hosts files and review captures uploaded by workspace
        owners and guests, anyone who believes content hosted on Margin infringes copyright or is unlawful may email
        ankitsah.design@outlook.com (Grievance Officer: Ankit Sah) with the project link and details. Valid requests are
        acknowledged within 24 hours and resolved within 15 days.
      </p>
    </LegalPage>
  );
}
