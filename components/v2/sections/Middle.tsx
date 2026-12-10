import type { CSSProperties } from "react";
import type { Status } from "../../pins/StatusChip";
import { Reveal } from "../../Reveal";
import { maskWords } from "../../ui";
import { Band, Display, Label, type } from "../kit";
import { CollabSwitch } from "./Collaboration";
import { BoardDemo } from "./BoardDemo";

/* ---------- 06 How it works ---------- */

const steps: { title: string; body: string; status: Status }[] = [
  {
    title: "Pin it.",
    body: "Your client clicks the exact spot and says what should change. A numbered pin keeps the note right there.",
    status: "To do",
  },
  {
    title: "Talk it through.",
    body: "Reply in the thread, so the context stays with the pin. Keep team-only notes private from your client.",
    status: "In progress",
  },
  {
    title: "Close it.",
    body: "Move it across the Review Board until it is done. Activity history shows who changed what, and when.",
    status: "Done",
  },
];

const dot: Partial<Record<Status, string>> = {
  "To do": "bg-ink/25",
  "In progress": "bg-electric",
  Done: "bg-[#177a52]",
};

/** Three steps in order; each ends on its board status. */
export function HowItWorks() {
  return (
    <Band id="how-it-works" labelledBy="how-title" plain>
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Label>How it works</Label>
            <Display
              id="how-title"
              lead="From first comment"
              rest="to final approval."
              stack
              className="mt-6"
            />
          </div>
          <p className="max-w-sm text-[1.0625rem] text-ink-soft lg:justify-self-end">
            Three steps, whether the work is a website, an app screen, an image
            or a PDF.
          </p>
        </div>
      </Reveal>
      {/* The steps reveal on their own, when they are reached. Same closed hairline box as Features. */}
      <Reveal inset="18%">
        <ol className="stagger relative mt-14 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex flex-col bg-white p-8 transition-colors duration-300 hover:bg-[#fcfcfc] sm:p-10"
            >
              {/* Status in the top-right corner; title and text rest on the bottom, with open space between. */}
              <p className="self-end">
                {/* The badge pops in after its step has risen, one step at a time (.pop-in). */}
                <span
                  style={{ "--i": i } as CSSProperties}
                  className="pop-in inline-flex items-center gap-2 rounded-full border border-rule bg-white px-4 py-2 text-xs font-medium text-ink-soft"
                >
                  <span
                    aria-hidden
                    className={`size-2 rounded-full ${dot[s.status]}`}
                  />
                  <span className="sr-only">Status after this step: </span>
                  {s.status}
                </span>
              </p>
              <div className="mt-auto pt-20">
                <h3 className={type.rowTitle}>
                  {maskWords(s.title, i * 4 + 2)[0]}
                </h3>
                <p className="mt-4 max-w-[19rem] text-pretty text-base text-ink-soft">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Band>
  );
}

/* ---------- 07 Collaboration and visibility ---------- */

export function Collaboration() {
  return (
    <Band id="collaboration" labelledBy="collab-title">
      <CollabSwitch
        intro={
          <>
            <Label>Better together</Label>
            <Display
              id="collab-title"
              lead="One conversation for your team."
              rest="The right view for your client."
              className="mt-6"
            />
            <p className="mt-6 max-w-md text-[1.0625rem] text-ink-soft">
              Your team talks privately. Your client sees only what you share.
            </p>
          </>
        }
      />
    </Band>
  );
}

/* ---------- 08 Review Board ---------- */

export function ReviewBoardDemo() {
  return (
    <Band id="review-board" labelledBy="board-title">
      <Label>One place to move work forward</Label>
      <div className="mt-6">
        <Display
          id="board-title"
          lead="Every comment."
          rest="One clear overview."
        />
        <p className="mt-6 max-w-xl text-[1.0625rem] text-ink-soft">
          Feedback from websites, web apps, mobile apps and visual files comes
          together in one Review Board. See what’s pending, what’s being
          reviewed and what’s already done.
        </p>
      </div>
      <BoardDemo />
    </Band>
  );
}
