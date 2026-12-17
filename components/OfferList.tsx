import { offer } from "@/content/offer";
import { CheckIcon, LockIcon } from "./icons";
import { PinMark } from "./pins/Pin";

const icon = {
  today: <PinMark n={1} size="sm" />,
  lifetime: (
    <span className="grid size-6 place-items-center rounded-full bg-ink text-white">
      <LockIcon size={13} />
    </span>
  ),
  setup: (
    <span className="grid size-6 place-items-center rounded-full bg-done text-white">
      <CheckIcon size={13} />
    </span>
  ),
} as const;

/** What a lifetime seat includes, plus the free fallback. */
export function OfferList({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-sm text-ink-faint">What a seat includes</p>
      <ul className="mt-3 space-y-2.5 in-[.v2]:mt-4 in-[.v2]:space-y-2">
        {offer.includes.map((item) => (
          <li key={item.key} className="flex gap-3.5 in-[.v2]:gap-4 rounded-2xl bg-white p-4 text-left">
            <span className="mt-0.5 shrink-0 in-[.v2]:mt-1">{icon[item.key]}</span>
            <span>
              <span className="block text-[1.0625rem] font-medium text-ink">{item.title}</span>
              <span className="mt-0.5 block in-[.v2]:mt-1 text-base text-ink-soft">{item.body}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-base text-ink-soft">{offer.riskReversal}</p>
    </div>
  );
}
