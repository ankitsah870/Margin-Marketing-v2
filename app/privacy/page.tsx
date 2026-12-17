import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";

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
      <h2>Deleting your data</h2>
      <p>
        You can delete any project in Margin, or email ankitsah.design@outlook.com at any time to remove your email or
        workspace data.
      </p>
    </LegalPage>
  );
}
