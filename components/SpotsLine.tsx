import { offer } from "@/content/offer";
import { getSpotsLeft } from "@/lib/waitlist";

/**
 * The offer terms with the real number of founding spots left (refreshed every minute).
 * Falls back to the plain terms if the count can't be read, and says so honestly when full.
 */
export async function SpotsLine({ className = "" }: { className?: string }) {
  const left = await getSpotsLeft();

  let text: string = offer.shortTerms;
  if (left === 0) {
    text = "The Founding 100 is full. Join the list and we’ll invite you to early access as soon as there’s room.";
  } else if (left !== null) {
    text = `${left} of ${offer.spots} founding spots left. Free during early access. Founding price locked for life.`;
  }

  return <p className={`text-sm text-ink-faint ${className}`}>{text}</p>;
}
