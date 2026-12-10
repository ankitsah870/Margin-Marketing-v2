import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Terms", robots: { index: false } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms">
      <p>This is a draft placeholder. Terms of service will be published before Margin opens to the public.</p>
    </LegalPage>
  );
}
