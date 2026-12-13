/** A booking button: opens an email. Without a booking address yet it says so instead of linking anywhere. */
export function BookButton({ href, label, dark = false }: { href: string | null; label: string; dark?: boolean }) {
  const base = "inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 py-2 text-center text-[0.9375rem] font-medium";
  if (!href) {
    return (
      <span aria-disabled="true" className={`${base} cursor-not-allowed border border-dashed ${dark ? "border-white/35 text-white/70" : "border-ink/25 text-ink-soft"}`}>
        Payment opens soon
      </span>
    );
  }
  return (
    <a href={href} className={`${base} transition-transform active:scale-[0.97] ${dark ? "bg-white text-ink" : "bg-ink text-white"}`}>
      {label}
    </a>
  );
}
