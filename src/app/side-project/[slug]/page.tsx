import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DraftMark } from "@/components/DraftMark";
import { formatPeriod, formatSince, site } from "@/content/site";

export function generateStaticParams() {
  return site.sideProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/side-project/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = site.sideProjects.find((p) => p.slug === slug);
  return { title: project ? `${project.name} — Side Project` : "Side Project" };
}

/**
 * Detail page. For now it shows what the list leaves out (full summary,
 * numbers, link); the write-up for each project goes here.
 */
export default async function SideProjectDetail({
  params,
}: PageProps<"/side-project/[slug]">) {
  const { slug } = await params;
  const project = site.sideProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="flex flex-1 flex-col py-[clamp(24px,5vh,56px)]">
      <Link href="/side-project" className="navlink self-start">
        ← Side Project
      </Link>

      <article className="mt-[clamp(28px,6vh,64px)] grid grid-cols-12 gap-x-5 gap-y-6">
        <header className="col-span-full min-[1001px]:col-[1/10]">
          <p className="m-0 flex items-center gap-3 font-mono text-xs text-muted">
            <span className="tabular-nums">{formatPeriod(project)}</span>
            {project.renewedAt && (
              <>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">
                  {formatSince(project.renewedAt)} 리뉴얼
                </span>
              </>
            )}
            {project.draft && <DraftMark />}
          </p>
          <h1 className="m-0 mt-3 font-display text-[clamp(36px,6.1vw,88px)] font-bold leading-[1.08] tracking-[-0.04em] [word-break:keep-all]">
            {project.name}
          </h1>
        </header>

        <div className="col-span-full min-[1001px]:col-[1/9]">
          <p className="m-0 max-w-[60ch] text-[16px] leading-[1.8] [word-break:keep-all]">
            {project.summary}
          </p>
          {project.metric && (
            <p className="mb-0 mt-5 font-mono text-[12px] leading-[1.7] text-accent [word-break:keep-all]">
              {project.metric}
            </p>
          )}
          <p className="mb-0 mt-5 font-mono text-[11px] text-muted">
            {project.stack.join(", ")}
          </p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="navlink mt-8"
          >
            {project.url.replace(/^https?:\/\//, "")} ↗
          </a>
        </div>
      </article>
    </main>
  );
}
