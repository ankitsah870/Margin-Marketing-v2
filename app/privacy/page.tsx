import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { ...pageMeta(
  "/privacy",
  "Privacy",
  "What Margin collects on this website and how to remove your email.",
), robots: { index: false } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy">
      <p>This is a draft placeholder and not yet a binding privacy policy.</p>
      <h2>What we collect on this website</h2>
      <p>
        When you join our email list we store your email address and which page you signed up from. We use it to send
        launch news and important updates about Margin.
      </p>
      <h2>Payments</h2>
      <p>Booking is by email, and payment is made by UPI or bank transfer, not on this site. We see the email you send and the name and note on your payment.</p>
      <h2>Removing your email</h2>
      <p>You can ask us to delete your email from our list at any time.</p>
    </LegalPage>
  );
}
