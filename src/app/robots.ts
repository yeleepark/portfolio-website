import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/** Everything is open to search and AI crawlers. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
