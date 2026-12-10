/** "margin" in the brand face, with a comment pin sitting in the word's own margin. */
export function Wordmark({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-start font-semibold tracking-[-0.05em] ${light ? "text-white" : "text-ink"} ${className}`}
    >
      <span className="text-[1.5rem] leading-none">margin</span>
      <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden className="ml-[3px] shrink-0 text-pin">
        <path d="M6 0a6 6 0 0 1 6 6 6 6 0 0 1-6 6H0V6a6 6 0 0 1 6-6Z" fill="currentColor" />
      </svg>
    </span>
  );
}
