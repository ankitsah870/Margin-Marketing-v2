import type { Metadata } from "next";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { OfferList } from "@/components/OfferList";
import { PayLink } from "@/components/PayLink";
import { Abstract, Band, Display, Label } from "@/components/v2/kit";
import { brand } from "@/content/brand";
import { offer } from "@/content/offer";
import { paypalUrl, upiUrl } from "@/content/payment";

export const metadata: Metadata = {
  title: "Founding lifetime: pay $49 once",
  description: `${brand} founding plan: one payment of $49, no monthly fee, 50 seats. Image and PDF review today, live website review coming with the Chrome extension. Or join the free early access list.`,
};

export default function V2EarlyAccess() {
  return (
    <Band labelledBy="ea-title" className="!pt-14 sm:!pt-20">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Label>Early access</Label>
          <Display as="h1" id="ea-title" lead="Founding" rest="lifetime." className="hero-words mt-6 max-w-[9ch]" />
          <p className="hero-rise mt-8 max-w-md text-[1.125rem] text-ink-soft [--d:500ms]">{offer.who}</p>
          <OfferList className="hero-rise mt-12 max-w-md [--d:650ms]" />
        </div>

        {/* The offer sits on the soft blue artwork: paying first, the free list as the fallback under it. */}
        <Abstract art="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="hero-rise flex items-center p-4 [--d:300ms] sm:p-6 lg:min-h-[36rem] lg:self-start">
          <div className="relative w-full rounded-3xl bg-white/90 p-6 backdrop-blur sm:p-8">
            <h2 className="text-[1.75rem] font-medium leading-tight tracking-[-0.03em] text-ink">$49, once</h2>
            <p className="mt-1 text-sm text-ink-soft">₹{offer.inr.toLocaleString("en-IN")} in India</p>
            <p className="mt-2 text-sm text-ink-soft">{offer.spots} seats. Put your email address in the payment note.</p>
            <div className="mt-6">
              <div className="grid gap-2">
                <PayLink href={paypalUrl(offer.price)} label={`${offer.cta} with PayPal`} primary />
                <PayLink href={upiUrl(offer.inr, `${brand} ${offer.name}`)} label={`${offer.cta} with UPI`} />
                <p className="text-center text-sm text-ink-soft">{offer.refund}</p>
              </div>
            </div>
            <div className="mt-8 border-t border-rule pt-8">
              <h3 className="text-[1.25rem] font-medium text-ink">Or join the free list</h3>
              <div className="mt-4">
                <WaitlistForm source="v2-early-access" onCard />
              </div>
            </div>
          </div>
        </Abstract>
      </div>
    </Band>
  );
}
