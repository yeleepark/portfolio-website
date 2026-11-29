import type { MetadataRoute } from "next";
import { jobDetails, jobPath } from "@/content/career";
import { navLinks, site } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

/**
 * Home, every menu page marked ready and, once Experience and Side Project are
 * among them, each of their detail pages. New pages appear on their own.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const projectPaths = navLinks.some((item) => item.href === "/side-project")
    ? site.sideProjects.map((project) => `/side-project/${project.slug}`)
    : [];

  const jobPaths = navLinks.some((item) => item.href === "/experience")
    ? Object.values(jobDetails).map((job) => jobPath(job.slug))
    : [];

  return [
    "/",
    ...navLinks.map((item) => item.href),
    ...jobPaths,
    ...projectPaths,
  ].map((path) => ({ url: absoluteUrl(path) }));
}
