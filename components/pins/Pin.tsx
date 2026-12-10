export type PinTone = "shared" | "internal" | "done";

const toneClass: Record<PinTone, string> = {
  shared: "bg-pin text-white",
  internal: "bg-note text-ink",
  done: "bg-done text-white",
};

const sizeClass = {
  sm: "size-6 text-[0.75rem]",
  md: "size-7 text-[0.8125rem]",
  lg: "size-8 text-sm",
};

type Common = {
  n: number;
  tone?: PinTone;
  size?: keyof typeof sizeClass;
  active?: boolean;
  className?: string;
};

/** The comment-pin shape: a circle with its bottom-left corner pointing at the spot. */
function pinClasses({ tone = "shared", size = "md", active, className = "" }: Omit<Common, "n">) {
  return [
    "inline-grid place-items-center shrink-0 font-semibold tnum leading-none select-none",
    "rounded-[50%_50%_50%_0] shadow-[0_1px_0_rgba(26,29,46,0.25)]",
    toneClass[tone],
    sizeClass[size],
    active ? "ring-4 ring-pin/25 scale-110" : "",
    "transition-transform duration-150",
    className,
  ].join(" ");
}

/** Decorative pin (inside a card, list, etc.). */
export function PinMark({ n, ...rest }: Common) {
  return (
    <span aria-hidden className={pinClasses(rest)}>
      {n}
    </span>
  );
}

