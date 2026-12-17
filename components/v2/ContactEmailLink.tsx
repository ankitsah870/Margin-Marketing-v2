"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckIcon } from "@/components/icons";

/** Copies the contact email on click and shows a floating bottom pill with an optional mail-app link, keeping footer columns completely steady. */
export function ContactEmailLink({
  email,
  label,
  subject = "Question about Margin",
  className = "",
}: {
  email: string;
  label: string;
  subject?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => setOpen(false), 5000);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function onCopyClick() {
    navigator.clipboard?.writeText(email).catch(() => {});
    setOpen(true);
  }

  return (
    <>
      <button type="button" onClick={onCopyClick} title={`Copy ${email}`} className={`cursor-pointer text-left ${className}`}>
        {label}
      </button>
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full bg-ink px-4 py-2.5 text-xs text-white shadow-[0_20px_48px_-12px_rgba(8,13,53,0.45)] ring-1 ring-white/10 motion-safe:animate-note-in sm:px-5 sm:text-[0.8125rem]"
          >
            <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-done text-white">
              <CheckIcon size={12} />
            </span>
            <span className="truncate font-medium">Copied {email}</span>
            <span aria-hidden className="h-3.5 w-px shrink-0 bg-white/20" />
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
              className="shrink-0 font-medium text-white/85 underline decoration-white/35 underline-offset-4 transition-colors hover:text-white"
            >
              Open mail app
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Dismiss notification"
              className="-mr-1 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white"
            >
              ×
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
