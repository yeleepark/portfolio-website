import type { JobDetail } from "@/content/career";
import { formatPeriod, type TimelineEntry } from "@/content/site";
import { FlowDiagram } from "./FlowDiagram";
import { Reveal } from "./Reveal";
import { Tenure } from "./Tenure";

/** One company: who and when, its headline numbers, then each project as a row. */
export function ExperienceDetail({
  entry,
  detail,
}: {
  entry: TimelineEntry;
  detail: JobDetail;
}) {
  return (
    <article>
      <header className="py-[clamp(28px,6vh,64px)]">
        <p className="m-0 flex flex-wrap gap-x-3 font-mono text-xs tabular-nums text-muted">
          <span>{formatPeriod(entry)}</span>
          <span className="text-ink">
            <Tenure start={entry.start} end={entry.end} />
          </span>
        </p>
        <h1 className="m-0 mt-3 font-display text-[clamp(36px,6.1vw,88px)] font-bold leading-[1.08] tracking-[-0.04em] [word-break:keep-all]">
          {entry.name}
        </h1>
        <p className="mb-0 mt-3 font-mono text-[12px] text-muted">{entry.role}</p>
        <p className="mb-0 mt-6 max-w-[60ch] text-[16px] leading-[1.8] [word-break:keep-all]">
          {detail.intro}
        </p>
        {detail.links && (
          <ul className="m-0 mt-6 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
            {detail.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="navlink"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {detail.highlights && (
        <dl className="m-0 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-line py-[clamp(24px,4.6vh,44px)] min-[1001px]:grid-cols-4">
          {detail.highlights.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse gap-2">
              <dt className="font-mono text-[11px] text-muted">{label}</dt>
              <dd className="m-0 font-display text-[clamp(20px,2.4vw,32px)] font-bold leading-[1.2] tracking-[-0.03em] text-accent">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {detail.groups.map((group, i) => (
        <section key={group.name ?? i} aria-label={group.name}>
          {group.name && (
            <h2 className="m-0 flex flex-wrap items-baseline gap-x-3 border-t border-line pb-2 pt-[clamp(32px,6vh,64px)] font-display text-[clamp(20px,2.4vw,28px)] font-bold tracking-[-0.02em]">
              {group.name}
              <span className="font-mono text-[11px] font-normal tracking-normal tabular-nums text-muted">
                {group.period}
              </span>
            </h2>
          )}
          {group.projects.map((project) => (
            <Reveal inView key={project.title}>
              <div className="grid grid-cols-12 gap-x-5 gap-y-4 border-t border-line py-[clamp(24px,4.6vh,44px)]">
                <h3 className="col-span-full m-0 text-[18px] font-medium leading-[1.5] [word-break:keep-all] min-[1001px]:col-[1/5]">
                  {project.title}
                </h3>
                <div className="col-span-full min-[1001px]:col-[5/13]">
                  <ul className="m-0 flex max-w-[68ch] list-disc flex-col gap-1.5 pl-4 text-[15px] leading-[1.75] marker:text-accent [word-break:keep-all]">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {project.stack && (
                    <p className="mb-0 mt-4 font-mono text-[11px] leading-[1.7] text-muted">
                      {project.stack.join(", ")}
                    </p>
                  )}
                  {project.flows && <FlowDiagram flows={project.flows} />}
                </div>
              </div>
            </Reveal>
          ))}
        </section>
      ))}
    </article>
  );
}
