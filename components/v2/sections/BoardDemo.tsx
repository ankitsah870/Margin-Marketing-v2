"use client";

import { useState } from "react";
import { CheckIcon } from "../../icons";
import { PinMark } from "../../pins/Pin";
import { StatusChip, type Status } from "../../pins/StatusChip";
import { tile } from "./Opening";

type Card = {
  n: number;
  title: string;
  source: string;
  activity: string;
  status: Status;
};
const cards: Card[] = [
  {
    n: 11,
    title: "Hero image crops the product on mobile",
    source: "Northwind site · Website",
    activity: "Today",
    status: "To do",
  },
  {
    n: 14,
    title: "Swap paragraph 2 and the quote",
    source: "Annual report · PDF",
    activity: "Yesterday",
    status: "To do",
  },
  {
    n: 12,
    title: "Continue is hard to tap on small screens",
    source: "Ledger app · Mobile app",
    activity: "2 replies",
    status: "In progress",
  },
  {
    n: 5,
    title: "Make the Growth plan stand out",
    source: "Northwind site · Website",
    activity: "1 internal note",
    status: "In progress",
  },
  {
    n: 17,
    title: "Revenue chart should start at zero",
    source: "Ledger dashboard · Web app",
    activity: "Waiting on Dana",
    status: "In review",
  },
  {
    n: 16,
    title: "Logo sits too close to the edge",
    source: "Spring campaign · Image",
    activity: "Closed Wed",
    status: "Done",
  },
  {
    n: 9,
    title: "Fix the footer link colour",
    source: "Northwind site · Website",
    activity: "Closed Tue",
    status: "Done",
  },
];
const columns: Status[] = ["To do", "In progress", "In review", "Done"];

const kind = (c: Card) => c.source.split(" · ")[1];
const kinds = ["All", ...new Set(cards.map(kind))];

type Drag = {
  n: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  w: number;
};

const columnAt = (x: number, y: number) =>
  (document
    .elementFromPoint(x, y)
    ?.closest("[data-col]")
    ?.getAttribute("data-col") as Status | undefined) ?? null;

/** Source filters above four columns. Cards drag between columns with a mouse or a finger, or move with the arrow keys. */
export function BoardDemo() {
  const [board, setBoard] = useState(cards);
  const [only, setOnly] = useState("All");
  const [drag, setDrag] = useState<Drag | null>(null);
  const [over, setOver] = useState<Status | null>(null);

  const move = (n: number, to: Status) =>
    setBoard((b) => b.map((c) => (c.n === n ? { ...c, status: to } : c)));
  const stop = () => {
    setDrag(null);
    setOver(null);
  };
  const shown = board.filter((c) => only === "All" || kind(c) === only);
  const held = drag && board.find((c) => c.n === drag.n);

  return (
    <div className="grow-in mt-14">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Show feedback from</legend>
          {kinds.map((k) => (
            <label
              key={k}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${only === k ? "bg-ink text-white" : "bg-white text-ink-soft ring-1 ring-black/5 hover:text-ink"}`}
            >
              <input
                type="radio"
                name="board-kind"
                className="sr-only"
                checked={only === k}
                onChange={() => setOnly(k)}
              />
              {k === "All" ? "All sources" : k}
            </label>
          ))}
        </fieldset>
        <p className="text-sm text-ink-faint">
          Try it: drag a card to another column.
        </p>
      </div>
      <div className="flex snap-x gap-px overflow-x-auto rounded-2xl border border-rule bg-rule">
        {columns.map((col) => {
          const inCol = shown.filter((c) => c.status === col);
          return (
            <section
              key={col}
              aria-label={col}
              data-col={col}
              className={`w-64 shrink-0 snap-start p-4 transition-colors duration-200 lg:w-auto lg:flex-1 ${over === col ? "bg-blue-soft" : "bg-[#fafafa]"}`}
            >
              <p className="flex items-center justify-between text-sm font-medium text-ink">
                {col}{" "}
                <span className="tnum text-ink-faint">{inCol.length}</span>
              </p>
              <ul className="mt-4 min-h-40 space-y-2">
                {inCol.map((c) => (
                  <li
                    // Keyed on the filter so cards settle in again each time it changes.
                    key={`${only}-${c.n}`}
                    tabIndex={0}
                    aria-label={`#${c.n} ${c.title}, ${c.status}. Arrow keys move it between columns.`}
                    onPointerDown={(e) => {
                      if (e.button !== 0) return;
                      const r = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.setPointerCapture(e.pointerId);
                      setDrag({
                        n: c.n,
                        x: e.clientX,
                        y: e.clientY,
                        dx: e.clientX - r.left,
                        dy: e.clientY - r.top,
                        w: r.width,
                      });
                    }}
                    onPointerMove={(e) => {
                      if (drag?.n !== c.n) return;
                      setDrag({ ...drag, x: e.clientX, y: e.clientY });
                      setOver(columnAt(e.clientX, e.clientY));
                    }}
                    onPointerUp={(e) => {
                      const to = columnAt(e.clientX, e.clientY);
                      if (drag?.n === c.n && to) move(c.n, to);
                      stop();
                    }}
                    onPointerCancel={stop}
                    onKeyDown={(e) => {
                      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft")
                        return;
                      e.preventDefault();
                      const to =
                        columns[
                          columns.indexOf(c.status) +
                            (e.key === "ArrowRight" ? 1 : -1)
                        ];
                      if (to) move(c.n, to);
                    }}
                    // touch-none: a finger on a card drags it instead of scrolling the page.
                    className={`${tile} cursor-grab touch-none select-none p-4 outline-none transition-[opacity,translate] duration-200 focus-visible:ring-2 focus-visible:ring-electric motion-safe:animate-note-in motion-safe:hover:-translate-y-0.5 ${drag?.n === c.n ? "opacity-30" : ""}`}
                  >
                    <CardBody c={c} />
                  </li>
                ))}
                {!inCol.length && (
                  <li className="py-8 text-center text-xs text-ink-faint">
                    {only === "All" ? "Drop a card here" : "Nothing here"}
                  </li>
                )}
              </ul>
            </section>
          );
        })}
      </div>
      {/* The card under the pointer while dragging; pointer-events-none so the column beneath it can be found. */}
      {drag && held && (
        <div
          aria-hidden
          className={`${tile} pointer-events-none fixed left-0 top-0 z-50 p-4 shadow-[0_24px_48px_-16px_rgba(17,17,17,0.35)]`}
          style={{
            width: drag.w,
            transform: `translate(${drag.x - drag.dx}px, ${drag.y - drag.dy}px) rotate(2deg)`,
          }}
        >
          <CardBody c={held} />
        </div>
      )}
    </div>
  );
}

function CardBody({ c }: { c: Card }) {
  const done = c.status === "Done";
  return (
    <>
      <p className="flex items-start gap-2 text-sm text-ink">
        <PinMark
          n={c.n}
          tone={done ? "done" : "shared"}
          size="sm"
          className="mt-px"
        />
        {c.title}
      </p>
      <p className="mt-2 text-xs text-ink-faint">{c.source}</p>
      <p className="mt-4 flex items-center justify-between gap-2 text-xs text-ink-soft">
        <span className="inline-flex items-center gap-1">
          {done && <CheckIcon size={11} />} {c.activity}
        </span>
        <StatusChip status={c.status} />
      </p>
    </>
  );
}
