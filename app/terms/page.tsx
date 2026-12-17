import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = pageMeta(
  "/terms",
  "Terms",
  "Simple terms for using Margin, founding lifetime seats, and refunds.",
);

export default function TermsPage() {
  return (
    <LegalPage title="Terms">
      <p>By using Margin, you agree to these plain terms.</p>
      <h2>Who can use Margin</h2>
      <p>
        Margin is a business tool intended for individuals and teams aged 18 and older. By creating a workspace or
        joining a review, you confirm that you are at least 18 years old.
      </p>
      <h2>Plans and lifetime seats</h2>
      <p>
        The Free plan includes 1 active project and unlimited client guests. Founding lifetime (₹3,999 / $49 once for
        one user) and Studio forever (₹11,999 / $149 once for up to 5 teammates) are one-time payments for as long as
        Margin runs, arranged by email to ankitsah.design@outlook.com.
      </p>
      <h2>Refunds</h2>
      <p>
        Founding lifetime and Studio forever seats come with a 7-day full refund—email ankitsah.design@outlook.com
        within 7 days of payment for a full refund.
      </p>
      <h2>Acceptable use &amp; takedowns</h2>
      <p>
        Use Margin only on websites, apps, images and PDFs you own or have permission to review. Do not abuse guest
        links or upload unlawful content. To report infringing or unlawful content, email ankitsah.design@outlook.com—valid
        requests are acknowledged within 24 hours and resolved within 15 days.
      </p>
      <h2>Business details &amp; governing law</h2>
      <p>
        Margin is operated by Ankit Sah (India). Questions about these terms or your account can be sent to
        ankitsah.design@outlook.com. These terms are governed by the laws of India.
      </p>
    </LegalPage>
  );
}
