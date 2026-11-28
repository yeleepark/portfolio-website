import { site } from "@/content/site";
import { Reveal } from "./Reveal";

/**
 * Full-screen list of side projects. Each row is one link: the name is the
 * anchor and stretches over the whole row, so the row hovers as a unit.
 */
export function SideProjects() {
  return (
    <section
      id="side-project"
      aria-labelledby="side-project-title"
      className="flex flex-1 flex-col justify-center py-[clamp(40px,8vh,96px)]"
    >
      <Reveal inView className="mb-[clamp(20px,4vh,40px)]">
        <h2
          id="side-project-title"
          className="m-0 font-mono text-xs font-normal text-muted"
        >
          Side Project
        </h2>
      </Reveal>

      <ol className="m-0 list-none border-t border-line p-0">
        {site.sideProjects.map((project, i) => (
          <li key={project.name} className="border-b border-line">
            <Reveal inView delay={0.08 * i}>
              <article className="group relative grid grid-cols-12 gap-x-5 gap-y-4 py-[clamp(24px,4.4vh,44px)]">
                <span className="col-span-full font-mono text-[11px] text-muted min-[1001px]:col-[1/3] min-[1001px]:pt-3">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="col-span-full min-[1001px]:col-[3/10]">
                  <h3 className="m-0 font-display text-[clamp(30px,5vw,60px)] font-bold leading-[1.1] tracking-[-0.04em] [word-break:keep-all]">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink no-underline transition-colors duration-200 after:absolute after:inset-0 group-hover:text-accent focus-visible:text-accent"
                    >
                      {project.name}
                    </a>
                  </h3>
                  <p className="mb-0 mt-4 max-w-[56ch] text-[15px] leading-[1.7] text-ink [word-break:keep-all]">
                    {project.summary}
                  </p>
                  {project.metric && (
                    <p className="mb-0 mt-4 font-mono text-[12px] leading-[1.7] text-accent [word-break:keep-all]">
                      {project.metric}
                    </p>
                  )}
                  <ul className="mb-0 mt-5 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 font-mono text-[11px] text-muted">
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>

                <span
                  aria-hidden="true"
                  className="col-span-full flex items-center gap-2 font-mono text-[11px] text-muted transition-colors duration-200 group-hover:text-accent min-[1001px]:col-[10/13] min-[1001px]:justify-self-end min-[1001px]:pt-3"
                >
                  {project.url.replace(/^https?:\/\//, "")}
                  <span className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </span>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
