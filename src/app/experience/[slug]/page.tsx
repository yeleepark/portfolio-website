import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ExperienceDetail } from "@/components/ExperienceDetail";
import { jobDetails, jobPath } from "@/content/career";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

/** A job from site.ts with its write-up. */
function findJob(slug: string) {
  const entry = site.experience.find((job) => job.slug === slug);
  return entry ? { entry, detail: jobDetails[entry.slug] } : null;
}

export function generateStaticParams() {
  return site.experience.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/experience/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = findJob(slug);
  if (!job) return { title: "Experience" };

  return {
    title: `${job.entry.name} — Experience`,
    ...pageMetadata(jobPath(job.entry.slug)),
  };
}

/**
 * Detail page. params is awaited inside Suspense so the back link belongs to
 * the shell that client navigations show right away.
 */
export default function ExperienceDetailPage({
  params,
}: PageProps<"/experience/[slug]">) {
  return (
    <main className="flex flex-1 flex-col pt-[clamp(24px,5vh,56px)]">
      <Link href="/experience" className="navlink self-start">
        ← Experience
      </Link>

      <Suspense>
        <Job params={params} />
      </Suspense>
    </main>
  );
}

async function Job({ params }: Pick<PageProps<"/experience/[slug]">, "params">) {
  const { slug } = await params;
  const job = findJob(slug);
  if (!job) notFound();

  return <ExperienceDetail {...job} />;
}
