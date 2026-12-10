"use client";

import Script from "next/script";
import { useId, useRef, useState, type FormEvent } from "react";
import { CheckIcon } from "../icons";

// Cloudflare Turnstile bot check. Off when no site key is set (local development).
const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
declare global {
  interface Window {
    turnstile?: { reset: (container: HTMLElement) => void };
  }
}

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; founding: boolean }
  | { kind: "error"; message: string };

export function WaitlistForm({
  source,
  align = "left",
  tone = "light",
  onCard = false,
}: {
  source: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** The form sits on a grey card, so the field needs a white fill to stay visible. */
  onCard?: boolean;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const botCheckRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const company = String(form.get("company") ?? "");
    const token = String(form.get("cf-turnstile-response") ?? "");

    if (!email) {
      setState({ kind: "error", message: "Enter your email address to join the Founding 100." });
      inputRef.current?.focus();
      return;
    }

    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, source, token }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; founding?: boolean };
      if (!res.ok) {
        setState({ kind: "error", message: data.error ?? "We couldn't save your email. Try again." });
        inputRef.current?.focus();
        // A bot-check token works once; get a fresh one for the next try.
        if (botCheckRef.current) window.turnstile?.reset(botCheckRef.current);
        return;
      }
      setState({ kind: "done", founding: data.founding !== false });
    } catch {
      setState({ kind: "error", message: "No connection. Check your internet and try again." });
    }
  }

  const dark = tone === "dark";

  if (state.kind === "done") {
    return (
      <div
        role="status"
        className={`flex max-w-md items-start gap-3 in-[.v2]:gap-4 ${align === "center" ? "mx-auto text-left" : ""}`}
      >
        <span className="mt-0.5 grid size-7 in-[.v2]:mt-1 in-[.v2]:size-8 shrink-0 place-items-center rounded-[50%_50%_50%_0] bg-done text-white">
          <CheckIcon size={15} />
        </span>
        <p className={dark ? "text-paper" : "text-ink"}>
          <strong className="block text-base font-semibold">
            {state.founding ? "You’re in the Founding 100." : "You’re on the list."}
          </strong>
          <span className={`text-sm ${dark ? "text-paper/75" : "text-ink-soft"}`}>
            {state.founding
              ? "We’ll email you to confirm your founding spot and book your setup call."
              : "The Founding 100 is full, so we’ll invite you to early access as soon as there’s room."}
          </span>
        </p>
      </div>
    );
  }

  const errorId = `${id}-error`;
  const hasError = state.kind === "error";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={`w-full max-w-lg ${align === "center" ? "mx-auto" : ""}`}
    >
      <label
        htmlFor={`${id}-email`}
        className={`mb-2 block text-sm font-medium ${dark ? "text-paper/80" : "text-ink-soft"} ${align === "center" ? "text-center" : ""}`}
      >
        Work email
      </label>
      <div className="flex flex-col gap-2 sm:flex-row in-[.v2]:sm:flex-col">
        <input
          ref={inputRef}
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="name@studio.com"
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errorId : undefined}
          className={[
            `h-12 w-full min-w-0 shrink-0 sm:w-auto sm:flex-1 in-[.v2]:sm:w-full in-[.v2]:sm:flex-none rounded-full border px-5 in-[.v2]:px-6 text-base text-ink placeholder:text-ink-faint ${dark || onCard ? "bg-white" : "bg-card"}`,
            "focus:border-pin focus:outline-none focus-visible:outline-2 focus-visible:outline-pin",
            hasError ? "border-[#b42318]" : "border-transparent",
          ].join(" ")}
        />
        {/* Honeypot */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="absolute -left-[9999px] h-px w-px opacity-0"
        />
        <button
          type="submit"
          disabled={state.kind === "sending"}
          className={`h-12 shrink-0 cursor-pointer rounded-full px-6 text-base font-medium disabled:cursor-wait disabled:opacity-70 ${dark ? "bg-white text-ink hover:bg-card" : "bg-ink text-white hover:bg-black"}`}
        >
          {state.kind === "sending" ? "Joining…" : "Join the Founding 100"}
        </button>
      </div>
      {turnstileKey && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          {/* Shows nothing unless Cloudflare needs the visitor to tick a box. */}
          <div ref={botCheckRef} className="cf-turnstile mt-2" data-sitekey={turnstileKey} data-appearance="interaction-only" />
        </>
      )}
      <p
        id={errorId}
        role="alert"
        className={`mt-2 min-h-5 text-sm ${dark ? "text-[#ffb4a8]" : "text-[#b42318]"} ${align === "center" ? "text-center" : ""}`}
      >
        {hasError ? state.message : ""}
      </p>
    </form>
  );
}
