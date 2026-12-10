import type { Metadata } from "next";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { OfferList } from "@/components/OfferList";
import { SpotsLine } from "@/components/SpotsLine";
import { Abstract, Band, Display, Label } from "@/components/v2/kit";
import { offer } from "@/content/offer";

export const metadata: Metadata = {
  title: "Early access: join the Founding 100",
  description:
    "Join the first 100 teams on Margin. Free during early access, founding price locked for life, and a setup call for your first review. No card needed.",
};

export default function V2EarlyAccess() {
  return (
    <Band labelledBy="ea-title" className="!pt-14 sm:!pt-20">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Label>Early access</Label>
          <Display as="h1" id="ea-title" lead="Join the" rest="Founding 100." className="hero-words mt-6 max-w-[9ch]" />
          <p className="hero-rise mt-8 max-w-md text-[1.125rem] text-ink-soft [--d:500ms]">{offer.who}</p>
          <OfferList className="hero-rise mt-12 max-w-md [--d:650ms]" />
        </div>

        {/* The form sits on the soft blue artwork so the page's one action is unmistakable. */}
        <Abstract art="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="hero-rise flex items-center p-4 [--d:300ms] sm:p-6 lg:min-h-[36rem] lg:self-start">
          <div className="relative w-full rounded-3xl bg-white/90 p-6 backdrop-blur sm:p-8">
            <h2 className="text-[1.75rem] font-medium leading-tight tracking-[-0.03em] text-ink">Save your spot</h2>
            <div className="mt-6">
              <WaitlistForm source="v2-early-access" onCard />
            </div>
            <SpotsLine className="mt-2" />
          </div>
        </Abstract>
      </div>
    </Band>
  );
}
