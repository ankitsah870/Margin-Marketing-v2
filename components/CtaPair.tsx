import { offer } from "@/content/offer";
import { claimUrl, startFreeUrl } from "@/content/payment";
import { ActionLink } from "./ui";
import { SecondaryLink } from "./v2/kit";

/** The two asks, the same everywhere: ask for free access, or claim a lifetime seat. */
export function CtaPair({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      <ActionLink href={claimUrl ?? "/pricing"} tone={tone === "dark" ? "light" : "dark"}>
        {offer.cta}
      </ActionLink>
      <SecondaryLink href={startFreeUrl ?? "/pricing"} tone={tone}>
        Ask for access
      </SecondaryLink>
    </div>
  );
}
