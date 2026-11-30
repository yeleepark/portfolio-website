import type { Flow } from "@/content/career";

/**
 * One flow as numbered steps joined by a rail. A step's branch (a failure,
 * a retry, a side path) hangs off it in terra with a dashed rule, so the main
 * path still reads straight down. Plain HTML, so it reflows at any width and
 * reads in order to assistive tech.
 */
function FlowChart({ flow }: { flow: Flow }) {
  return (
    <figure className="m-0">
      <figcaption className="mb-3 font-mono text-[11px] text-muted">{flow.title}</figcaption>
      <ol className="m-0 list-none p-0">
        {flow.steps.map((step, i) => {
          const last = i === flow.steps.length - 1;
          return (
            <li key={step.label} className="relative grid grid-cols-[22px_1fr] gap-x-3">
              {/* The rail runs from this marker down to the next one. */}
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-[10.5px] top-[22px] w-px bg-line"
                />
              )}
              <span
                aria-hidden="true"
                className="relative z-[1] flex h-[22px] w-[22px] items-center justify-center border border-ink bg-bg font-mono text-[10px] tabular-nums"
              >
                {i + 1}
              </span>
              <div className={`[word-break:keep-all] ${last ? "" : "pb-4"}`}>
                <p className="m-0 text-[14px] font-medium leading-[22px]">{step.label}</p>
                {step.detail && (
                  <p className="m-0 mt-0.5 text-[13px] leading-[1.65] text-muted">
                    {step.detail}
                  </p>
                )}
                {step.branch && (
                  <p className="m-0 mt-2 border-l border-dashed border-terra pl-3 text-[12.5px] leading-[1.65] text-terra">
                    <span aria-hidden="true">↳ </span>
                    {step.branch}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

/** A project's flows, side by side when there are two and the screen is wide. */
export function FlowDiagram({ flows }: { flows: readonly Flow[] }) {
  return (
    <div
      className={`mt-6 grid gap-x-8 gap-y-8 border-t border-line pt-6 ${
        flows.length > 1 ? "min-[761px]:grid-cols-2" : "max-w-[520px]"
      }`}
    >
      {flows.map((flow) => (
        <FlowChart key={flow.title} flow={flow} />
      ))}
    </div>
  );
}
