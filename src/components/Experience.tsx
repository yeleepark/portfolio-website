import Link from "next/link";
import { jobDetails, jobPath } from "@/content/career";
import { entryId, formatPeriod, site, type TimelineEntry } from "@/content/site";
import { CareerYear } from "./CareerYear";
import { Reveal } from "./Reveal";
import { Tenure } from "./Tenure";

/**
 * The Experience page: one row per development job that opens its detail page.
 */
export function Experience() {
  return (
    <main
      aria-labelledby="experience-title"
      className="flex flex-1 flex-col justify-center py-[clamp(40px,8vh,96px)]"
    >
      <Reveal inView className="mb-[clamp(20px,4vh,40px)]">
        <h1 id="experience-title" className="m-0 font-mono text-xs font-normal text-muted">
          Experience
          <span className="ml-3 text-accent">
            <CareerYear />
          </span>
        </h1>
      </Reveal>

      <JobList entries={site.experience} />
    </main>
  );
}

/**
 * Rows like the Side Project list: the name is the link and stretches over the
 * whole row.
 */
function JobList({ entries }: { entries: readonly TimelineEntry[] }) {
  return (
    <ol className="m-0 list-none border-t border-line p-0">
      {entries.map((entry, i) => {
        const detail = jobDetails[entry.start];
        if (!detail) return null;

        return (
          <li key={entryId(entry)} className="border-b border-line">
            <Reveal inView delay={0.08 * i}>
              <article className="group relative grid grid-cols-12 items-center gap-x-5 gap-y-3 py-[clamp(24px,4.6vh,44px)]">
                <p className="col-span-full m-0 flex flex-wrap gap-x-3 font-mono text-[11px] tabular-nums text-muted min-[1001px]:col-[1/4]">
                  <span>{formatPeriod(entry)}</span>
                  <span className="text-ink">
                    <Tenure start={entry.start} end={entry.end} />
                  </span>
                </p>

                <div className="col-span-full min-[1001px]:col-[4/10]">
                  <h3 className="m-0 font-display text-[clamp(28px,4vw,48px)] font-bold leading-[1.15] tracking-[-0.04em] [word-break:keep-all]">
                    <Link
                      href={jobPath(detail.slug)}
                      className="text-ink no-underline transition-colors duration-200 after:absolute after:inset-0 group-hover:text-accent focus-visible:text-accent"
                    >
                      {entry.name}
                    </Link>
                  </h3>
                  <p className="mb-0 mt-2 font-mono text-[11px] text-muted">{entry.role}</p>
                  <p className="mb-0 mt-3 text-[15px] leading-[1.7] [word-break:keep-all]">
                    {detail.intro}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="col-span-full mt-1 flex items-center gap-2 font-mono text-[12px] text-ink transition-colors duration-200 group-hover:text-accent min-[1001px]:col-[10/13] min-[1001px]:mt-0 min-[1001px]:justify-self-end"
                >
                  <span className="border-b border-current pb-0.5">자세히 보기</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
