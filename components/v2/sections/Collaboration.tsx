"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LockIcon, ReplyIcon } from "../../icons";
import { Byline, InternalLabel, type Person } from "../../pins/Comment";
import { PinMark } from "../../pins/Pin";
import { StatusChip } from "../../pins/StatusChip";

/* Better together: one review window and a Your team / Your client switch that swaps on its own. */

type View = "team" | "client";

const CYCLE_MS = 4000;

const dana: Person = { name: "Dana Okafor", side: "Client" };
const lee: Person = { name: "Lee Park", side: "Team" };
const sam: Person = { name: "Sam Ortiz", side: "Team" };

/** The internal note. `hidden` folds it away (height and opacity) so the change is visible. */
function InternalReply({ hidden }: { hidden: boolean }) {
  return (
    <li
      aria-hidden={hidden}
      className={`-ml-4 grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.2,0.75,0.15,1)] ${hidden ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"}`}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="mb-4 rounded-r-lg border-l-2 border-note bg-note-soft py-2 pl-4 pr-2">
          <span className="flex items-center gap-2">
            <ReplyIcon size={13} className="text-ink-faint" />
            <Byline person={lee} />
          </span>
          <span className="mt-1 block">
            <InternalLabel />
          </span>
          <p className="mt-1 text-base text-ink-soft">Use the brand blue, not the sale red.</p>
        </div>
      </div>
    </li>
  );
}

/** The thread in a small review window: where it is pinned, the thread, and the reply box for this view. */
function ReviewWindow({ view }: { view: View }) {
  const client = view === "client";
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-28px_rgba(17,17,17,0.3)] ring-1 ring-black/5">
      <div className="flex items-center justify-between gap-4 border-b border-rule px-4 py-2">
        <span className="flex min-w-0 items-center gap-2 text-xs text-ink-soft">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-[#4ade80]" />
          <span className="truncate">Pricing page · Growth plan</span>
        </span>
        <StatusChip status="In progress" />
      </div>

      <article className="flex-1 p-4">
        <header className="flex items-center gap-2">
          <PinMark n={5} size="sm" />
          <Byline person={dana} />
        </header>
        <p className="mt-2 text-base text-ink">Make the Growth plan the one that stands out.</p>
        <ul className="mt-4 border-l-2 border-line-soft pl-4">
          <InternalReply hidden={client} />
          <li>
            <span className="flex items-center gap-2">
              <ReplyIcon size={13} className="text-ink-faint" />
              <Byline person={sam} />
            </span>
            <p className="mt-1 text-base text-ink-soft">On it. New version this afternoon.</p>
          </li>
        </ul>
      </article>

      <div className="border-t border-rule p-4">
        <p className="flex items-center justify-between gap-4 rounded-full h-10 bg-[#f4f4f4] px-4 text-sm text-ink-faint">
          <span className="truncate">{client ? "Reply to the team" : "Reply or add a note"}</span>
          {!client && (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-note-soft px-2 py-1 text-xs font-medium text-ink">
              <LockIcon size={11} /> Internal
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

/**
 * Two columns: the section intro on the left; on the right the switch above one review window.
 * While in view it swaps every few seconds; the option it will swap to fills with soft grey until it does.
 * That fill's own CSS animation ends the wait (onAnimationEnd), so what you see and the switch never drift apart.
 * A mouse hover (not a tap) pauses and hides the fill, so a paused wait never looks stuck. A click picks a view and restarts the wait. No auto-swap with reduced motion.
 */
export function CollabSwitch({ intro }: { intro: ReactNode }) {
  const [view, setView] = useState<View>("team");
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [motion, setMotion] = useState(false);
  const [cycle, setCycle] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setMotion(true);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = (v: View) => {
    setView(v);
    setCycle((c) => c + 1); // restart the wait
  };
  const upcoming: View = view === "team" ? "client" : "team";
  const running = inView && !hovered;

  return (
    <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-20">
      {/* Top-aligned: pt centres the label on the switch row, so both columns start on one line. */}
      <div className="lg:pt-4">{intro}</div>
      <div ref={ref} onPointerEnter={(e) => setHovered(e.pointerType === "mouse")} onPointerLeave={() => setHovered(false)}>
        <fieldset className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <legend className="sr-only">See the thread as</legend>
          <div className="relative grid grid-cols-2 overflow-hidden rounded-full bg-white p-1 shadow-[0_6px_16px_-10px_rgba(17,17,17,0.35)] ring-1 ring-black/5">
            {motion && (
              <span
                key={cycle}
                aria-hidden
                onAnimationEnd={() => show(upcoming)}
                className={`absolute inset-y-1 w-[calc(50%-0.25rem)] rounded-full bg-ink/[0.08] transition-opacity duration-300 ${running ? "" : "opacity-0"} ${upcoming === "client" ? "left-1/2" : "left-1"}`}
                // Revealed with a rounded clip, not scaled, so its leading edge stays round.
                style={{ animation: `fill-reveal ${CYCLE_MS}ms linear forwards ${running ? "running" : "paused"}` }}
              />
            )}
            {/* The dark pill: one element that slides under whichever option is chosen. */}
            <span
              aria-hidden
              className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.2,0.75,0.15,1)] ${view === "client" ? "translate-x-full" : ""}`}
            />
            {(["team", "client"] as const).map((v) => (
              <label
                key={v}
                className={`relative cursor-pointer rounded-full px-6 py-2 text-center text-sm font-medium transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${view === v ? "text-white" : "text-ink-soft hover:text-ink"}`}
              >
                <input type="radio" name="collab-view" value={v} checked={view === v} onChange={() => show(v)} className="sr-only" />
                {v === "team" ? "Your team" : "Your client"}
              </label>
            ))}
          </div>
          {/* Not a live region: it would be read out every few seconds while the switch runs. */}
          <p className="text-sm text-ink-soft">
            {view === "team" ? "Sees everything, internal note included." : "Sees only the shared replies."}
          </p>
        </fieldset>
        <ReviewWindow view={view} />
      </div>
    </div>
  );
}
