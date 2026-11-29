"use client";

import { useEffect, useRef, useState } from "react";
import { formatSince } from "@/content/site";

export type Pin = {
  key: string;
  /** id of the entry on the page that the pin scrolls to; its two pins share it. */
  id: string;
  /** "YYYY-MM"; for an ongoing pin, a month after all real ones. */
  month: string;
  /** Marks "현재" on a job still going on. */
  ongoing: boolean;
  name: string;
  /** What happened that month, e.g. "입사". */
  event: string;
  /** Development jobs get a filled dot, everything else a hollow one. */
  filled: boolean;
};

/**
 * Joining, leaving, entering and graduating on one horizontal line, oldest on
 * the left. It starts at the first development job; a button brings in what came
 * before. A pin scrolls to its entry (globals.css flashes it). Where the pins do
 * not fit, the strip scrolls sideways.
 */
export function TimelineStrip({
  pins,
  since,
}: {
  pins: readonly Pin[];
  /** "YYYY-MM" the development career began; older pins start out hidden. */
  since: string;
}) {
  const [showEarlier, setShowEarlier] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const shown = showEarlier ? pins : pins.filter((pin) => pin.month >= since);
  const hasEarlier = pins.some((pin) => pin.month < since);

  // Bring the newly shown pins into view; a row-reverse strip scrolls leftwards
  // into negative offsets.
  useEffect(() => {
    const el = strip.current;
    el?.scrollTo({ left: showEarlier ? -el.scrollWidth : 0, behavior: "smooth" });
  }, [showEarlier]);

  return (
    <nav aria-label="타임라인">
      {/* row-reverse makes a strip that overflows start at its newest end. */}
      <div ref={strip} className="flex flex-row-reverse overflow-x-auto p-1.5">
        <ol
          id="timeline-pins"
          className="m-0 flex w-full shrink-0 list-none p-0"
          style={{ minWidth: shown.length * 76 }}
        >
          {shown.map((pin, i) => (
            <li
              key={pin.key}
              // The stretch leading to "현재" is drawn in the accent colour.
              className={`relative flex-1 before:absolute before:left-0 before:right-0 before:top-[4px] before:h-px last:before:hidden ${
                shown[i + 1]?.ongoing ? "before:bg-accent" : "before:bg-line"
              }`}
            >
              <a
                href={`#${pin.id}`}
                className="group relative block pr-0.5 text-muted no-underline transition-colors duration-200 hover:text-ink"
              >
                <span
                  aria-hidden="true"
                  className={`relative block size-[9px] rounded-full border border-accent transition-shadow duration-200 group-hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_30%,transparent)] ${
                    pin.filled ? "bg-accent" : "bg-bg"
                  }`}
                >
                  {pin.ongoing && (
                    <span className="absolute -inset-px rounded-full bg-accent motion-safe:animate-ping" />
                  )}
                </span>
                <span
                  className={`mt-3 block font-mono text-[11px] leading-[1.4] tabular-nums ${
                    pin.ongoing ? "text-accent" : ""
                  }`}
                >
                  {pin.ongoing ? "현재" : formatSince(pin.month)}
                </span>
                <span className="mt-1 block text-[11px] leading-[1.5] text-ink [word-break:keep-all] min-[1001px]:text-[12px]">
                  {pin.name}
                </span>
                <span className="block text-[11px] leading-[1.5] [word-break:keep-all] min-[1001px]:text-[12px]">
                  {pin.event}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      {hasEarlier && (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1.5">
          <button
            type="button"
            aria-expanded={showEarlier}
            aria-controls="timeline-pins"
            onClick={() => setShowEarlier((open) => !open)}
            className="navlink"
          >
            {showEarlier ? "− 개발 이전 이력 접기" : "+ 개발 이전 이력 보기"}
          </button>
          {showEarlier && (
            <p className="m-0 flex gap-4 font-mono text-[10px] text-muted">
              <span>● 개발</span>
              <span>○ 그 외</span>
            </p>
          )}
        </div>
      )}
    </nav>
  );
}
