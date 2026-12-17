"use client";

import Link from "next/link";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckIcon } from "@/components/icons";
import { offer } from "@/content/offer";
import { claimLifetimePath, claimStudioPath } from "@/content/payment";
import { getEmailValidationError } from "@/lib/email";

const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { reset: (container: HTMLElement) => void };
  }
}

type PlanChoice = "solo" | "studio";
type TeamRole = "freelancer" | "agency" | "design" | "product";
type BillingChoice = "monthly" | "yearly";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; email: string; plan: PlanChoice }
  | { kind: "error"; message: string };

const roles: { value: TeamRole; label: string }[] = [
  { value: "freelancer", label: "Freelancer" },
  { value: "agency", label: "Agency" },
  { value: "design", label: "Design team" },
  { value: "product", label: "Product team" },
];

export function SubscribeForm() {
  const searchParams = useSearchParams();
  const initialPlan: PlanChoice = searchParams.get("plan") === "studio" ? "studio" : "solo";

  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const botCheckRef = useRef<HTMLDivElement>(null);

  const [plan, setPlan] = useState<PlanChoice>(initialPlan);
  const [role, setRole] = useState<TeamRole>(initialPlan === "studio" ? "agency" : "freelancer");
  const [billing, setBilling] = useState<BillingChoice>("monthly");
  const [state, setState] = useState<State>({ kind: "idle" });

  useEffect(() => {
    const param = searchParams.get("plan");
    if (param === "solo" || param === "studio") {
      setPlan(param);
      setRole(param === "studio" ? "agency" : "freelancer");
    }
  }, [searchParams]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const company = String(form.get("company") ?? "");
    const token = String(form.get("cf-turnstile-response") ?? "");

    const emailProblem = getEmailValidationError(email);
    if (emailProblem) {
      setState({ kind: "error", message: emailProblem });
      inputRef.current?.focus();
      return;
    }

    const source = `sub-${plan}-${role}-${billing === "yearly" ? "yr" : "mo"}`.slice(0, 40);

    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, source, token }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setState({ kind: "error", message: data.error ?? "We couldn't save your request. Try again." });
        inputRef.current?.focus();
        if (botCheckRef.current) window.turnstile?.reset(botCheckRef.current);
        return;
      }
      setState({ kind: "done", email, plan });
    } catch {
      setState({ kind: "error", message: "Couldn't reach the server right now. Check your internet and try again." });
    }
  }

  if (state.kind === "done") {
    const lifetimeHref = state.plan === "studio" ? claimStudioPath : claimLifetimePath;
    const lifetimeLabel = state.plan === "studio"
      ? `Claim Studio forever (₹${offer.studioInr.toLocaleString("en-IN")} / $${offer.studioPrice} once)`
      : `Claim Founding lifetime (₹${offer.inr.toLocaleString("en-IN")} / $${offer.price} once)`;

    return (
      <div role="status" className="rounded-3xl bg-white p-8 ring-1 ring-black/5 sm:p-10">
        <div className="flex items-start gap-4">
          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-[50%_50%_50%_0] bg-done text-white">
            <CheckIcon size={16} />
          </span>
          <div>
            <h2 className="text-[1.25rem] font-medium tracking-[-0.02em] text-ink">
              You’re on the {state.plan === "studio" ? "Studio" : "Solo"} waitlist.
            </h2>
            <p className="mt-2 text-[0.9375rem] text-ink-soft">
              We’ll email <span className="font-medium text-ink">{state.email}</span> as soon as monthly plans open.
            </p>
            <p className="mt-6 border-t border-rule pt-5 text-sm text-ink-soft">
              Prefer not to wait?{" "}
              <Link href={lifetimeHref} className="font-medium text-ink underline underline-offset-4 hover:text-electric">
                {lifetimeLabel}
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const errorId = `${id}-error`;
  const hasError = state.kind === "error";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl bg-white p-6 ring-1 ring-black/5 sm:p-10"
    >
      <div className="space-y-6">
        <fieldset>
          <legend className="text-sm font-medium text-ink">Which plan are you waiting for?</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label
              className={`flex cursor-pointer flex-col rounded-2xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${
                plan === "solo"
                  ? "border-ink bg-[#f7f7f7]"
                  : "border-rule bg-white hover:border-ink/25"
              }`}
            >
              <input
                type="radio"
                name="plan"
                value="solo"
                checked={plan === "solo"}
                onChange={() => setPlan("solo")}
                className="sr-only"
              />
              <span className="flex items-center justify-between text-sm font-medium text-ink">
                Solo
                <span className="text-xs font-normal text-ink-soft">₹{offer.solo.inr} / ${offer.solo.usd} mo</span>
              </span>
              <span className="mt-1 text-xs text-ink-soft">Just you, unlimited projects</span>
            </label>

            <label
              className={`flex cursor-pointer flex-col rounded-2xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${
                plan === "studio"
                  ? "border-ink bg-[#f7f7f7]"
                  : "border-rule bg-white hover:border-ink/25"
              }`}
            >
              <input
                type="radio"
                name="plan"
                value="studio"
                checked={plan === "studio"}
                onChange={() => setPlan("studio")}
                className="sr-only"
              />
              <span className="flex items-center justify-between text-sm font-medium text-ink">
                Studio
                <span className="text-xs font-normal text-ink-soft">₹{offer.studio.inr.toLocaleString("en-IN")} / ${offer.studio.usd} mo</span>
              </span>
              <span className="mt-1 text-xs text-ink-soft">Up to {offer.studio.members} members, unlimited projects</span>
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium text-ink">How you work</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {roles.map((r) => (
              <label
                key={r.value}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${
                  role === r.value
                    ? "border-ink bg-ink text-white"
                    : "border-rule bg-white text-ink-soft hover:border-ink/25 hover:text-ink"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={r.value}
                  checked={role === r.value}
                  onChange={() => setRole(r.value)}
                  className="sr-only"
                />
                {r.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium text-ink">Billing preference</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {([
              ["monthly", "Monthly"],
              ["yearly", "Yearly (2 months free)"],
            ] as const).map(([value, label]) => (
              <label
                key={value}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${
                  billing === value
                    ? "border-ink bg-ink text-white"
                    : "border-rule bg-white text-ink-soft hover:border-ink/25 hover:text-ink"
                }`}
              >
                <input
                  type="radio"
                  name="billing"
                  value={value}
                  checked={billing === value}
                  onChange={() => setBilling(value)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${id}-email`} className="block text-sm font-medium text-ink">
            Work email
          </label>
          <input
            ref={inputRef}
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="name@studio.com"
            onChange={() => {
              if (state.kind === "error") setState({ kind: "idle" });
            }}
            aria-invalid={hasError || undefined}
            aria-describedby={hasError ? errorId : undefined}
            className={`mt-2 h-12 w-full rounded-full border bg-[#f5f5f5] px-5 text-base text-ink placeholder:text-ink-faint focus:border-ink focus:bg-white focus:outline-none focus-visible:outline-2 focus-visible:outline-electric ${
              hasError ? "border-[#b42318]" : "border-transparent"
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
            {state.kind === "sending" ? "Saving…" : plan === "studio" ? "Join Studio waitlist" : "Join Solo waitlist"}
          </button>
          <p className="mt-3 text-center text-xs text-ink-soft">
            Used only to email you when Solo and Studio launch—opt out anytime. By submitting, you agree to our{" "}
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
            <p id={errorId} role="alert" className="mt-3 text-sm text-[#b42318]">
              {state.message}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
