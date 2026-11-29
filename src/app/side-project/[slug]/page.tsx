import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectOverview } from "@/components/ProjectOverview";
import { ProjectStory, ProjectToc } from "@/components/ProjectStory";
import { formatSince, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return site.sideProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/side-project/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = site.sideProjects.find((p) => p.slug === slug);
  if (!project) return { title: "Side Project" };

  return {
    title: `${project.name} — Side Project`,
    ...pageMetadata(`/side-project/${project.slug}`),
  };
}

/**
 * Detail page. params is awaited inside Suspense so the back link belongs to
 * the shell that client navigations show right away.
 */
export default function SideProjectDetail({
  params,
}: PageProps<"/side-project/[slug]">) {
  return (
    <main className="flex flex-1 flex-col pt-[clamp(24px,5vh,56px)]">
      <Link href="/side-project" className="navlink self-start">
        ← Side Project
      </Link>

      <Suspense>
        <ProjectArticle params={params} />
      </Suspense>
    </main>
  );
}

/**
 * What the list leaves out: summary, results, role, link and the write-up.
 * With a write-up the page scrolls one screen at a time (see data-fullpage in
 * globals.css) and the first screen holds the table of contents.
 */
async function ProjectArticle({
  params,
}: Pick<PageProps<"/side-project/[slug]">, "params">) {
  const { slug } = await params;
  const project = site.sideProjects.find((p) => p.slug === slug);
  if (!project) notFound();
  const { story } = project;

  return (
    <article
      data-fullpage={story ? "" : undefined}
      className="grid grid-cols-12 gap-x-5"
    >
      <div
        id="overview"
        data-page={story ? "" : undefined}
        className={`col-span-full grid grid-cols-12 content-center gap-x-8 gap-y-8 py-[clamp(28px,6vh,64px)] ${
          // The header and back link share the first screen; the margin snaps
          // back to the very top of the document.
          story ? "min-h-[calc(100svh-150px)] scroll-mt-[160px]" : ""
        }`}
      >
        <div className="col-span-full min-[1001px]:col-[1/7]">
          <p className="m-0 font-mono text-xs tabular-nums text-muted">
            {formatSince(project.since)}
          </p>
          <h1 className="m-0 mt-3 font-display text-[clamp(36px,6.1vw,88px)] font-bold leading-[1.08] tracking-[-0.04em] [word-break:keep-all]">
            {project.name}
          </h1>
          <p className="mb-0 mt-6 max-w-[60ch] text-[16px] leading-[1.8] [word-break:keep-all]">
            {project.summary}
          </p>
          <ProjectOverview results={project.results} overview={project.overview} />
          <p className="mb-0 mt-5 font-mono text-[11px] text-muted">
            {project.stack.join(", ")}
          </p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="navlink mt-6"
          >
            {project.linkLabel ?? project.url.replace(/^https?:\/\//, "")} ↗
          </a>
        </div>

        {story && (
          <div className="col-span-full self-center min-[1001px]:col-[8/13]">
            <ProjectToc story={story} />
          </div>
        )}
      </div>

      {story && <ProjectStory story={story} />}
    </article>
  );
}
