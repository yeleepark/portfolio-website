import type { Metadata } from "next";
import { profileLinks, site, stackLabel } from "@/content/site";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public origin: the override, else the Vercel production domain. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

export const SITE_TITLE = `${site.nameKo} (${site.name}) — ${site.role} 포트폴리오`;

const { careerStart, location, stack } = site.facts;
const { pain, lead, make } = site.headline;

export const SITE_DESCRIPTION = [
  `${site.role} ${site.nameKo}(${site.name})의 포트폴리오.`,
  careerStart && `${careerStart.slice(0, 4)}년부터 개발하고 있습니다.`,
  `주요 기술: ${stackLabel}.`,
  `${pain}${lead} ${make}`,
]
  .filter(Boolean)
  .join(" ");

/** Open Graph fields every page shares. */
export const OPEN_GRAPH = {
  type: "website",
  locale: "ko_KR",
  siteName: site.mark,
  // Served by app/opengraph-image.tsx. Named here because a nested page's
  // openGraph would otherwise drop the image.
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_TITLE }],
} satisfies Metadata["openGraph"];

/**
 * Canonical URL and og:url for one page. A page's openGraph replaces the
 * layout's instead of merging with it, so the shared fields are repeated here.
 */
export function pageMetadata(path: string): Metadata {
  return {
    alternates: { canonical: path },
    openGraph: { ...OPEN_GRAPH, url: path },
  };
}

/** schema.org graph for the home page: the site, the profile page and the person. */
export function homeJsonLd() {
  const url = absoluteUrl("/");
  const person = { "@id": `${url}#person` };
  const website = { "@id": `${url}#website` };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        ...website,
        url,
        name: site.mark,
        inLanguage: "ko-KR",
        publisher: person,
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "ko-KR",
        isPartOf: website,
        mainEntity: person,
      },
      {
        "@type": "Person",
        ...person,
        name: site.nameKo,
        alternateName: site.name,
        url,
        jobTitle: site.role,
        description: SITE_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: location.city,
          addressCountry: location.country,
        },
        knowsAbout: stack,
        sameAs: profileLinks.map((link) => link.href),
      },
    ],
  };
}
