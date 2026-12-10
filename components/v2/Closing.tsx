import { ActionLink } from "../ui";
import { Abstract, Band, Display, Label, SecondaryLink } from "./kit";

/** Closing band on every v2 page: the dark light-streak artwork with the one remaining ask. */
export function Closing() {
  return (
    <Band labelledBy="closing-title" className="!py-10">
      <Abstract art="streaks" sizes="100vw" className="flex min-h-[34rem] flex-col justify-between p-8 sm:p-12 lg:p-16">
        <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/30 to-transparent" />
        <div className="relative">
          <Label tone="dark">Margin</Label>
        </div>
        <div className="relative grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <Display id="closing-title" tone="dark" lead="Never ask “which button?”" rest="again." className="max-w-[12ch]" />
          <div className="max-w-sm lg:justify-self-end">
            <p className="text-[1.0625rem] text-white/80">
              Keep every comment connected to the work. Give your team and clients a clearer way to review, discuss and
              resolve feedback.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ActionLink href="/early-access" tone="light">
                Get early access
              </ActionLink>
              <SecondaryLink href="/product" tone="dark">
                See the product
              </SecondaryLink>
            </div>
          </div>
        </div>
      </Abstract>
    </Band>
  );
}
