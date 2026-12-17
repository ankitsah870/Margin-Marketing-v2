import type { Metadata } from "next";
import { Suspense } from "react";
import { SubscribeForm } from "@/components/forms/SubscribeForm";
import { Band, Display, Label, SecondaryLink } from "@/components/v2/kit";
import { offer } from "@/content/offer";
import { claimUrl } from "@/content/payment";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/subscribe",
  "Get notified when Solo and Studio open",
  "Leave your details to get an email as soon as Margin Solo and Studio monthly plans open.",
);

export default function SubscribePage() {
  return (
    <Band labelledBy="subscribe-title" className="!pt-12 sm:!pt-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
        <div>
          <Label>Monthly plans</Label>
          <Display
            as="h1"
            id="subscribe-title"
            lead="Get notified when"
            rest="Solo and Studio open."
            stack
            className="hero-words mt-6"
          />
          <p className="mt-6 max-w-md text-[1.0625rem] text-ink-soft">
            Monthly plans aren’t open yet. Tell us which plan fits your work and we’ll email you first when they launch.
          </p>
          <div className="mt-8 space-y-2 border-t border-rule pt-6 text-sm text-ink-soft">
            <p>
              <strong className="font-medium text-ink">Don’t want to wait?</strong> Founding lifetime seats are open now at ₹
              {offer.inr.toLocaleString("en-IN")} / ${offer.price} once ({offer.spots} seats, 7-day full refund).
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {claimUrl && (
              <SecondaryLink href={claimUrl}>Claim lifetime seat</SecondaryLink>
            )}
            <SecondaryLink href="/pricing">Back to pricing</SecondaryLink>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="h-[28rem] rounded-3xl bg-white p-8 ring-1 ring-black/5" aria-busy="true" />
          }
        >
          <SubscribeForm />
        </Suspense>
      </div>
    </Band>
  );
}
