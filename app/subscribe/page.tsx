import type { Metadata } from "next";
import { Suspense } from "react";
import { SubscribeForm } from "@/components/forms/SubscribeForm";
import { Band, Display, Label, SecondaryLink } from "@/components/v2/kit";
import { offer } from "@/content/offer";
import { claimLifetimePath } from "@/content/payment";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/subscribe",
  "Join the Solo & Studio waitlist",
  "Join the waitlist to get notified as soon as Margin Solo and Studio monthly plans open.",
);

export default function SubscribePage() {
  return (
    <Band labelledBy="subscribe-title" className="!pt-12 !pb-20 sm:!pt-16 sm:!pb-28 lg:!pt-20 lg:!pb-32">
      <div className="grid lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-x-16">
        <div className="lg:col-span-2">
          <Label>Monthly waitlist</Label>
        </div>
        <div className="mt-6">
          <Display
            as="h1"
            id="subscribe-title"
            lead="Join the"
            rest="launch waitlist."
            stack
            className="hero-words [text-box:trim-start_cap_alphabetic]"
          />
          <p className="hero-rise mt-6 max-w-md text-[1.0625rem] text-ink-soft [--d:450ms]">
            Solo and Studio monthly plans open soon. Pick the plan that fits your team and we’ll email you first on launch day.
          </p>
          <div className="hero-rise mt-8 space-y-2 border-t border-rule pt-6 text-sm text-ink-soft [--d:600ms]">
            <p>
              <strong className="font-medium text-ink">Don’t want to wait?</strong> Founding lifetime seats are open now at ₹
              {offer.inr.toLocaleString("en-IN")} / ${offer.price} once ({offer.spots} seats, 7-day full refund).
            </p>
          </div>
          <div className="hero-rise mt-8 flex flex-wrap items-center gap-3 [--d:700ms]">
            <SecondaryLink href={claimLifetimePath}>Claim lifetime seat</SecondaryLink>
            <SecondaryLink href="/pricing">Back to pricing</SecondaryLink>
          </div>
        </div>

        <div className="hero-rise mt-10 lg:mt-6 [--d:250ms]">
          <Suspense
            fallback={<div className="h-[28rem] rounded-3xl bg-white p-8 ring-1 ring-black/5" aria-busy="true" />}
          >
            <SubscribeForm />
          </Suspense>
        </div>
      </div>
    </Band>
  );
}
