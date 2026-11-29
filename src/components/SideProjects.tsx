import Link from "next/link";
import { formatSince, sideProjectsByNewest } from "@/content/site";
import { Reveal } from "./Reveal";

/**
 * The Side Project page. Rows stay short on purpose: name, one line, start
 * month and stack. The name is the link and stretches over the whole row, so the row
 * hovers as a unit and opens the detail page.
 */
export function SideProjects() {
  return (
    <main
      id="side-project"
      aria-labelledby="side-project-title"
      className="flex flex-1 flex-col justify-center py-[clamp(40px,8vh,96px)]"
    >
      <Reveal inView className="mb-[clamp(20px,4vh,40px)]">
        <h1
          id="side-project-title"
          className="m-0 font-mono text-xs font-normal text-muted"
        >
          Side Project
        </h1>
      </Reveal>

      <ol className="m-0 list-none border-t border-line p-0">
        {sideProjectsByNewest.map((project, i) => (
          <li key={project.slug} className="border-b border-line">
            <Reveal inView delay={0.08 * i}>
              <article className="group relative grid grid-cols-12 items-center gap-x-5 gap-y-3 py-[clamp(24px,4.6vh,44px)]">
                <span className="col-span-full font-mono text-[11px] text-muted min-[1001px]:col-[1/3]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="col-span-full min-[1001px]:col-[3/10]">
                  <h2 className="m-0 font-display text-[clamp(30px,5vw,60px)] font-bold leading-[1.1] tracking-[-0.04em] [word-break:keep-all]">
                    <Link
                      href={`/side-project/${project.slug}`}
                      className="text-ink no-underline transition-colors duration-200 after:absolute after:inset-0 group-hover:text-accent focus-visible:text-accent"
                    >
                      {project.name}
                    </Link>
                  </h2>
                  <p className="mb-0 mt-3 text-[15px] leading-[1.7] text-ink [word-break:keep-all]">
                    {project.oneLine}
                  </p>
                  <p className="mb-0 mt-4 flex items-baseline gap-x-4 font-mono text-[11px] text-muted">
                    <span className="tabular-nums">{formatSince(project.since)}</span>
                    <span aria-hidden="true">/</span>
                    <span>{project.stack.join(", ")}</span>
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
        ))}
      </ol>
    </main>
  );
}
