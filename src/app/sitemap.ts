import type { MetadataRoute } from "next";
import { navLinks } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

/** Home plus every menu page marked ready, so new pages appear on their own. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...navLinks.map((item) => item.href)].map((path) => ({
    url: absoluteUrl(path),
  }));
}
