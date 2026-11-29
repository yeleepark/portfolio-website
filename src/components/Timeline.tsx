import Link from "next/link";
import type { ReactNode } from "react";
import { entryId, formatPeriod, type TimelineEntry } from "@/content/site";
import { Reveal } from "./Reveal";
import { Tenure } from "./Tenure";

/**
 * A titled list of dated entries: the title in the left columns, then one row per
 * entry with the period ahead of the name so dates line up for scanning.
 * Renders nothing without entries.
 */
export function Timeline({
  title,
  note,
  entries,
  showTenure = false,
  more,
}: {
  title: string;
  /** Shown beside the title. */
  note?: ReactNode;
  entries: readonly TimelineEntry[];
  /** Adds how long each entry lasted, to the right of its period. */
  showTenure?: boolean;
  /** A link under the list, to the page that says more. */
  more?: { href: "/experience"; label: string };
}) {
  if (entries.length === 0) return null;

  return (
    <section
      aria-label={title}
      className="mt-[clamp(40px,7vh,80px)] grid grid-cols-12 gap-x-5 gap-y-4 border-t border-line pt-6"
    >
      <h2 className="col-span-full m-0 font-mono text-xs font-normal text-muted min-[1001px]:col-[1/3]">
        {title}
        {note && <span className="ml-3 text-accent">{note}</span>}
      </h2>

      <ol className="col-span-full m-0 flex list-none flex-col gap-8 p-0 min-[1001px]:col-[3/13]">
        {entries.map((entry) => (
          <li key={entryId(entry)} id={entryId(entry)} className="timeline-entry">
            <Reveal
              inView
              className="grid gap-x-5 gap-y-2 min-[701px]:grid-cols-[220px_1fr]"
            >
              <p className="m-0 flex flex-wrap items-baseline gap-x-3 self-start whitespace-nowrap font-mono text-[11px] leading-[2.4] tabular-nums text-muted">
                <span>{formatPeriod(entry)}</span>
                {showTenure && (
                  <span className="text-ink">
                    <Tenure start={entry.start} end={entry.end} />
                  </span>
                )}
              </p>
              <div>
                <h3 className="m-0 flex flex-wrap items-baseline gap-x-3 text-[18px] font-medium leading-[1.5]">
                  {entry.name}
                  <span className="font-mono text-[11px] font-normal text-muted">
                    {entry.role}
                  </span>
                </h3>
                {entry.summary && (
                  <p className="mb-0 mt-2 max-w-[60ch] text-[15px] leading-[1.7] [word-break:keep-all]">
                    {entry.summary}
                  </p>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      {more && (
        <div className="col-span-full mt-3 min-[1001px]:col-[3/13]">
          <Link href={more.href} className="navlink">
            {more.label} →
          </Link>
        </div>
      )}
    </section>
  );
}
