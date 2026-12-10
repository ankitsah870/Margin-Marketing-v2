import { LockIcon, ReplyIcon } from "../icons";
import { PinMark, type PinTone } from "./Pin";
import { StatusChip, type Status } from "./StatusChip";

export type Person = { name: string; side: "Team" | "Client" };

export type Reply = { author: Person; body: string; internal?: boolean };

export type CommentData = {
  n: number;
  author: Person;
  body: string;
  internal?: boolean;
  status?: Status;
  replies?: Reply[];
};

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
}

function Avatar({ person }: { person: Person }) {
  const tone = person.side === "Client" ? "bg-ink text-paper" : "bg-pin-soft text-pin-deep";
  return (
    <span
      aria-hidden
      className={`grid size-6 shrink-0 place-items-center rounded-full text-[0.6875rem] font-bold ${tone}`}
    >
      {initials(person.name)}
    </span>
  );
}

export function Byline({ person }: { person: Person }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Avatar person={person} />
      <span className="truncate text-[0.8125rem] font-semibold text-ink">{person.name}</span>
      <span className="text-[0.8125rem] text-ink-faint">{person.side}</span>
    </span>
  );
}

export function InternalLabel() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink">
      <LockIcon size={13} />
      Internal note. Only your team sees this.
    </span>
  );
}

/**
 * A comment as it appears in Margin: pin number, author, text, replies.
 * Internal notes get the highlighter treatment and never carry the shared colour.
 */
export function Comment({
  data,
  active,
  compact,
  className = "",
  id,
}: {
  data: CommentData;
  active?: boolean;
  compact?: boolean;
  className?: string;
  id?: string;
}) {
  const tone: PinTone = data.internal ? "internal" : data.status === "Done" ? "done" : "shared";
  const surface = data.internal
    ? "bg-note-soft border-note"
    : "bg-surface border-line";

  return (
    <article
      id={id}
      className={[
        "rounded-2xl border p-4 text-left transition-[box-shadow,border-color] duration-200",
        surface,
        active ? "shadow-[0_0_0_3px_var(--color-pin-soft)] border-pin" : "",
        className,
      ].join(" ")}
    >
      <header className="flex items-center gap-2.5">
        <PinMark n={data.n} tone={tone} size="sm" />
        <Byline person={data.author} />
      </header>
      {data.internal && (
        <p className="mt-2.5">
          <InternalLabel />
        </p>
      )}
      <p className="mt-2 text-base text-ink">{data.body}</p>
      {data.replies && data.replies.length > 0 && (
        <ul className="mt-3 space-y-3 border-l-2 border-line-soft pl-3">
          {data.replies.map((r, i) => (
            <li
              key={i}
              className={r.internal ? "-ml-3 rounded-r-lg border-l-2 border-note bg-note-soft py-2 pl-3 pr-2" : ""}
            >
              <span className="flex items-center gap-2">
                <ReplyIcon size={13} className="text-ink-faint" />
                <Byline person={r.author} />
              </span>
              {r.internal && (
                <span className="mt-1 block">
                  <InternalLabel />
                </span>
              )}
              <p className="mt-1 text-base text-ink-soft">{r.body}</p>
            </li>
          ))}
        </ul>
      )}
      {data.status && !compact && (
        <p className="mt-3">
          <span className="sr-only">Status: </span>
          <StatusChip status={data.status} />
        </p>
      )}
    </article>
  );
}
