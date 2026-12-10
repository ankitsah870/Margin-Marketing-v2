import { CheckIcon } from "../icons";

export const statuses = ["To do", "In progress", "In review", "Done"] as const;
export type Status = (typeof statuses)[number];

/** Colour encodes progress: grey, soft blue, solid blue, green. Square tag, not a pill: badges aren't clickable. */
const statusClass: Record<Status, string> = {
  "To do": "bg-card-deep text-ink-soft",
  "In progress": "bg-pin-soft text-pin-deep",
  "In review": "bg-pin text-white",
  Done: "bg-done text-white",
};

export function StatusChip({ status, className = "" }: { status: Status; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[0.75rem] font-medium leading-5 ${statusClass[status]} ${className}`}
    >
      {status === "Done" && <CheckIcon size={12} />}
      {status}
    </span>
  );
}
