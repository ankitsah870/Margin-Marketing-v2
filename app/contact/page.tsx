import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Band, Display, Label, SecondaryLink } from "@/components/v2/kit";
import { offer } from "@/content/offer";
import { bookingEmail } from "@/content/payment";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/contact",
  "Contact Margin: ask for access or claim a seat",
  "Write once to request free workspace access, claim a Founding lifetime seat, or ask a question about Margin.",
);

export default function ContactPage() {
  return (
    <Band labelledBy="contact-title" className="!pt-12 !pb-20 sm:!pt-16 sm:!pb-28 lg:!pt-20 lg:!pb-32">
      <div className="grid lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-x-16">
        <div className="lg:col-span-2">
          <Label>Contact</Label>
        </div>
        <div className="mt-6">
          <Display
            as="h1"
            id="contact-title"
            lead="Write once,"
            rest="get a direct reply."
            stack
            className="hero-words [text-box:trim-start_cap_alphabetic]"
          />
          <p className="hero-rise mt-6 max-w-md text-[1.0625rem] text-ink-soft [--d:450ms]">
            Ask for free access, claim one of the {offer.spots} Founding lifetime seats, or ask anything about using Margin with your clients.
          </p>
          <div className="hero-rise mt-8 space-y-3 border-t border-rule pt-6 text-sm text-ink-soft [--d:600ms]">
            <p>
              <strong className="font-medium text-ink">Direct inbox:</strong> {bookingEmail}
            </p>
            <p>
              <strong className="font-medium text-ink">Founding lifetime:</strong> ₹{offer.inr.toLocaleString("en-IN")} / ${offer.price} once · 7-day full refund.
            </p>
            <p>
              <strong className="font-medium text-ink">Waitlist for monthly plans:</strong> Looking for Solo or Studio monthly pricing instead?{" "}
              <Link href="/subscribe" className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-electric">
                Join the waitlist
              </Link>
              .
            </p>
          </div>
          <div className="hero-rise mt-8 flex flex-wrap items-center gap-3 [--d:700ms]">
            <SecondaryLink href="/pricing">See plans</SecondaryLink>
            <SecondaryLink href="/product">Explore product</SecondaryLink>
          </div>
        </div>

        <div className="hero-rise mt-10 lg:mt-6 [--d:250ms]">
          <Suspense fallback={<div className="h-[32rem] rounded-3xl bg-white p-8 ring-1 ring-black/5" aria-busy="true" />}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </Band>
  );
}
