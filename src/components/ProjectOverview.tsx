import type { ProjectResults } from "@/content/site";

/** The scan-first part of a detail page: results, then who did what. */
export function ProjectOverview({
  results,
  overview,
}: {
  results: ProjectResults | null;
  overview: readonly { label: string; text: string }[] | null;
}) {
  return (
    <>
      {results && (
        <div className="mt-8">
          <dl className="m-0 flex flex-wrap gap-x-12 gap-y-5">
            {results.figures.map((figure) => (
              <div key={figure.label} className="flex flex-col-reverse">
                <dt className="font-mono text-[11px] text-muted">{figure.label}</dt>
                <dd className="m-0 font-display text-[clamp(28px,3.4vw,40px)] font-bold leading-[1.25] tracking-[-0.03em] tabular-nums text-accent">
                  {figure.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mb-0 mt-2 font-mono text-[11px] text-muted">
            {results.source}
          </p>
        </div>
      )}

      {overview && (
        <dl className="m-0 mt-8 max-w-[560px] border-t border-line">
          {overview.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[80px_1fr] items-baseline gap-4 border-b border-line py-2.5"
            >
              <dt className="font-mono text-[11px] text-muted">{row.label}</dt>
              <dd className="m-0 text-[14px] leading-[1.7] [word-break:keep-all]">
                {row.text}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}
