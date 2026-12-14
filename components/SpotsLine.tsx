import { offer } from "@/content/offer";

/** The offer terms in one line. No seat counter: nothing on the site counts lifetime seats yet. */
export function SpotsLine({ className = "" }: { className?: string }) {
  return <p className={`text-sm text-ink-faint ${className}`}>{offer.shortTerms}</p>;
}
