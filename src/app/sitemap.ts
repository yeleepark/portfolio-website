import type { MetadataRoute } from "next";
import { navLinks, site } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

/**
 * Home, every menu page marked ready and, once Side Project is one of them, each
 * project's detail page. New pages appear on their own.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const projectPaths = navLinks.some((item) => item.href === "/side-project")
    ? site.sideProjects.map((project) => `/side-project/${project.slug}`)
    : [];

  return ["/", ...navLinks.map((item) => item.href), ...projectPaths].map(
    (path) => ({ url: absoluteUrl(path) }),
  );
}
