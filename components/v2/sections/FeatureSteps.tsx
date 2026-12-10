import type { CSSProperties } from "react";
import { type } from "../kit";

const heights = ["xl:h-64", "xl:h-72", "xl:h-80", "xl:h-[23rem]", "xl:h-[26rem]", "xl:h-[29rem]"];
const ease = "ease-[cubic-bezier(0.2,0.75,0.15,1)]";

/**
 * Six rising steps. On scroll each step builds up from its bottom edge, one after another (.build-up in globals.css).
 * On hover a step lifts and its number rolls over like a counter.
 * The reveal sits on the inner card and the hover on the <li>, so the lift is never clipped and neither effect overrides the other.
 */
export function FeatureSteps({ features }: { features: { title: string; body: string }[] }) {
  return (
    <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:items-end">
      {features.map((f, i) => {
        const dark = i === features.length - 1;
        const n = String(i + 1).padStart(2, "0");
        const numCls = `tnum block text-[2.5rem] font-medium leading-none tracking-[-0.03em] ${dark ? "text-white" : "text-ink"}`;
        return (
          <li key={f.title} className={`group transition-[translate] duration-300 ${ease} motion-safe:hover:-translate-y-2 ${heights[i]}`}>
            <div
              style={{ "--i": i } as CSSProperties}
              className={`build-up flex h-full flex-col justify-between gap-8 rounded-2xl p-6 ${dark ? "bg-ink" : "bg-[#f0f0f0]"}`}
            >
              {/* Two copies of the number stacked; hover slides the second one up into view. */}
              <span className="block h-[2.5rem] overflow-hidden">
                <span className={`block transition-transform duration-500 ${ease} motion-safe:group-hover:-translate-y-1/2`}>
                  <span className={numCls}>{n}</span>
                  <span aria-hidden className={numCls}>
                    {n}
                  </span>
                </span>
              </span>
              <div>
                <h3 className={`${type.title} ${dark ? "!text-white" : ""}`}>{f.title}</h3>
                <p className={`mt-4 max-w-xs text-[0.9375rem] ${dark ? "text-white/65" : "text-ink-soft"}`}>{f.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
