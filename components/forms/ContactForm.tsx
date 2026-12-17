"use client";

import Link from "next/link";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckIcon } from "@/components/icons";
import { bookingEmail, bookingUrl } from "@/content/payment";
import { getEmailValidationError } from "@/lib/email";

const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { reset: (container: HTMLElement) => void };
  }
}

type Topic = "access" | "lifetime" | "studio" | "general";

const topics: { value: Topic; label: string; placeholder: string }[] = [
  {
    value: "access",
    label: "Free access",
    placeholder: "Share what you want to review first (a live website, app, or design files) and we’ll send your workspace invite.",
  },
  {
    value: "lifetime",
    label: "Founding lifetime",
    placeholder: "Tell us your website or studio name and we’ll reserve one of the 50 lifetime seats (₹3,999 / $49 once).",
  },
  {
    value: "studio",
    label: "Studio forever",
    placeholder: "Tell us your studio name and team size (up to 5 members) to claim a Studio forever seat.",
  },
  {
    value: "general",
    label: "General question",
    placeholder: "Ask anything about Margin, live site reviews, pricing, or demos.",
  },
];

type ErrorField = "name" | "email" | "message";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; email: string }
  | { kind: "error"; message: string; field?: ErrorField; fallbackMailto?: string | null; showFallback?: boolean };

export function ContactForm() {
  const searchParams = useSearchParams();
  const rawTopic = searchParams.get("topic");
  const initialTopic: Topic =
    rawTopic === "access" || rawTopic === "lifetime" || rawTopic === "studio" || rawTopic === "general"
      ? rawTopic
      : "access";

  const id = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const botCheckRef = useRef<HTMLDivElement>(null);

  const [topic, setTopic] = useState<Topic>(initialTopic);
  const [state, setState] = useState<State>({ kind: "idle" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const param = searchParams.get("topic");
    if (param === "access" || param === "lifetime" || param === "studio" || param === "general") {
      setTopic(param);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!copiedEmail) return;
    const t = setTimeout(() => setCopiedEmail(false), 3000);
    return () => clearTimeout(t);
  }, [copiedEmail]);

  const currentTopic = topics.find((t) => t.value === topic) ?? topics[0];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const company = String(form.get("company") ?? "");
    const token = String(form.get("cf-turnstile-response") ?? "");

    if (name.length < 2) {
      setState({
        kind: "error",
        field: "name",
        message: "Enter your name (at least 2 characters) so we know who to reply to.",
      });
      nameRef.current?.focus();
      return;
    }
    const emailProblem = getEmailValidationError(email);
    if (emailProblem) {
      setState({ kind: "error", field: "email", message: emailProblem });
      emailRef.current?.focus();
      return;
    }
    if (message.length < 8) {
      setState({
        kind: "error",
        field: "message",
        message: "Write a brief note (at least 8 characters) so we can help right away.",
      });
      messageRef.current?.focus();
      return;
    }

    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message, company, token }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        field?: ErrorField;
        error?: string;
        fallback?: boolean;
        fallbackMailto?: string | null;
      };
      if (!res.ok) {
        if (data.field === "name") nameRef.current?.focus();
        else if (data.field === "email") emailRef.current?.focus();
        else if (data.field === "message") messageRef.current?.focus();
        setState({
          kind: "error",
          field: data.field,
          message: data.error ?? "We couldn't send your message just now. Please try again.",
          fallbackMailto: data.fallbackMailto ?? null,
          showFallback: Boolean(data.fallback || data.fallbackMailto),
        });
        if (botCheckRef.current) window.turnstile?.reset(botCheckRef.current);
        return;
      }
      setState({ kind: "done", email });
    } catch {
      const subject = `[Margin] ${currentTopic.label} — ${name}`;
      setState({
        kind: "error",
        message: "Couldn't reach the server right now. Check your internet connection or use the email option below.",
        fallbackMailto: bookingUrl(subject, [`Name: ${name}`, `Reply email: ${email}`, "", message]),
        showFallback: true,
      });
    }
  }

  if (state.kind === "done") {
    return (
      <div role="status" className="rounded-3xl bg-white p-8 ring-1 ring-black/5 sm:p-10">
        <div className="flex items-start gap-4">
          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-[50%_50%_50%_0] bg-done text-white">
            <CheckIcon size={16} />
          </span>
          <div>
            <h2 className="text-[1.25rem] font-medium tracking-[-0.02em] text-ink">Message received.</h2>
            <p className="mt-2 text-[0.9375rem] text-ink-soft">
              We’ll reply to <span className="font-medium text-ink">{state.email}</span> shortly with your next steps.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-rule pt-5">
              <button
                type="button"
                onClick={() => setState({ kind: "idle" })}
                className="cursor-pointer rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink/[0.04]"
              >
                Send another message
              </button>
              <Link
                href="/pricing"
                className="rounded-full px-5 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                Back to pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const errorId = `${id}-error`;
  const hasError = state.kind === "error";
  const nameInvalid = state.kind === "error" && state.field === "name";
  const emailInvalid = state.kind === "error" && state.field === "email";
  const messageInvalid = state.kind === "error" && state.field === "message";

  function clearFieldError(field: ErrorField) {
    if (state.kind === "error" && (!state.field || state.field === field)) {
      setState({ kind: "idle" });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl bg-white p-6 ring-1 ring-black/5 sm:p-10">
      <div className="space-y-6">
        <fieldset>
          <legend className="text-sm font-medium text-ink">What are you writing about?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {topics.map((t) => (
              <label
                key={t.value}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${
                  topic === t.value
                    ? "border-ink bg-ink text-white"
                    : "border-rule bg-white text-ink-soft hover:border-ink/25 hover:text-ink"
                }`}
              >
                <input
                  type="radio"
                  name="topic"
                  value={t.value}
                  checked={topic === t.value}
                  onChange={() => setTopic(t.value)}
                  className="sr-only"
                />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className="block text-sm font-medium text-ink">
              Your name
            </label>
            <input
              ref={nameRef}
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Ananya Rao"
              onChange={() => clearFieldError("name")}
              aria-invalid={nameInvalid || undefined}
              aria-describedby={nameInvalid ? errorId : undefined}
              className={`mt-2 h-12 w-full rounded-full border bg-[#f5f5f5] px-5 text-base text-ink placeholder:text-ink-faint focus:border-ink focus:bg-white focus:outline-none focus-visible:outline-2 focus-visible:outline-electric ${
                nameInvalid ? "border-[#b42318]" : "border-transparent"
              }`}
            />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className="block text-sm font-medium text-ink">
              Work email
            </label>
            <input
              ref={emailRef}
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="name@studio.com"
              onChange={() => clearFieldError("email")}
              aria-invalid={emailInvalid || undefined}
              aria-describedby={emailInvalid ? errorId : undefined}
              className={`mt-2 h-12 w-full rounded-full border bg-[#f5f5f5] px-5 text-base text-ink placeholder:text-ink-faint focus:border-ink focus:bg-white focus:outline-none focus-visible:outline-2 focus-visible:outline-electric ${
                emailInvalid ? "border-[#b42318]" : "border-transparent"
              }`}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-message`} className="block text-sm font-medium text-ink">
            Message
          </label>
          <textarea
            ref={messageRef}
            id={`${id}-message`}
            name="message"
            rows={4}
            placeholder={currentTopic.placeholder}
            onChange={() => clearFieldError("message")}
            aria-invalid={messageInvalid || undefined}
            aria-describedby={messageInvalid ? errorId : undefined}
            className={`mt-2 w-full resize-y rounded-3xl border bg-[#f5f5f5] px-5 py-3.5 text-base text-ink placeholder:text-ink-faint focus:border-ink focus:bg-white focus:outline-none focus-visible:outline-2 focus-visible:outline-electric ${
              messageInvalid ? "border-[#b42318]" : "border-transparent"
            }`}
          />
        </div>

        {/* Honeypot */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="absolute -left-[9999px] h-px w-px opacity-0"
        />

        {turnstileKey && (
          <>
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
            <div ref={botCheckRef} className="cf-turnstile" data-sitekey={turnstileKey} data-appearance="interaction-only" />
          </>
        )}

        <div>
          <button
            type="submit"
            disabled={state.kind === "sending"}
            className="h-12 w-full cursor-pointer rounded-full bg-ink px-6 text-[0.9375rem] font-medium text-white transition-colors hover:bg-black disabled:cursor-wait disabled:opacity-70"
          >
            {state.kind === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="mt-3 text-center text-xs text-ink-soft">
            We reply directly to your email—by submitting, you agree to our{" "}
            <Link href="/privacy" className="underline decoration-ink/30 underline-offset-2 hover:text-ink">
              Privacy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="underline decoration-ink/30 underline-offset-2 hover:text-ink">
              Terms
            </Link>
            .
          </p>
          {hasError && (
            <div id={errorId} role="alert" className="mt-4 rounded-2xl border border-[#b42318]/20 bg-[#fff5f5] p-4 text-sm text-[#b42318]">
              <p>{state.message}</p>
              {state.showFallback && bookingEmail && (
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                  {state.fallbackMailto && (
                    <a
                      href={state.fallbackMailto}
                      className="rounded-full bg-ink px-4 py-2 font-medium text-white transition-colors hover:bg-black"
                    >
                      Open in email app
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(bookingEmail).catch(() => {});
                      setCopiedEmail(true);
                    }}
                    className="cursor-pointer rounded-full border border-ink/20 bg-white px-4 py-2 font-medium text-ink transition-colors hover:bg-card"
                  >
                    {copiedEmail ? `Copied ${bookingEmail}` : `Copy ${bookingEmail}`}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
