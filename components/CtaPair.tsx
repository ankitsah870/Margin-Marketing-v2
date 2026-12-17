import { offer } from "@/content/offer";
import { askAccessPath, claimLifetimePath } from "@/content/payment";
import { ActionLink } from "./ui";
import { SecondaryLink } from "./v2/kit";

/** The two asks, consistent across every page: ask for free access, or claim a lifetime seat via /contact. */
export function CtaPair({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      <ActionLink href={claimLifetimePath} tone={tone === "dark" ? "light" : "dark"}>
        {offer.cta}
      </ActionLink>
      <SecondaryLink href={askAccessPath} tone={tone}>
        Ask for access
      </SecondaryLink>
    </div>
  );
}
