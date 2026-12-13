/** A plain link to PayPal or UPI. Without a payment detail yet, it shows as not ready instead of linking anywhere. */
export function PayLink({ href, label, primary = false }: { href: string | null; label: string; primary?: boolean }) {
  const cls = `inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 py-2 text-center text-[0.9375rem] font-medium ${primary ? "bg-ink text-white" : "border border-ink/15 text-ink"}`;
  if (!href) {
    return (
      <span className={`${cls} cursor-not-allowed opacity-50`} aria-disabled="true">
        {label} (link coming soon)
      </span>
    );
  }
  return (
    <a href={href} className={`${cls} transition-transform active:scale-[0.97]`}>
      {label}
    </a>
  );
}
