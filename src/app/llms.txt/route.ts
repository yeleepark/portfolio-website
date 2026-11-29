import {
  formatPeriod,
  locationLabel,
  navLinks,
  profileLinks,
  sideProjectsByNewest,
  site,
  stackLabel,
  type TimelineEntry,
} from "@/content/site";
import { absoluteUrl, SITE_DESCRIPTION } from "@/lib/seo";

/** One line per job or school, with its summary when it has one. */
const timelineLines = (entries: readonly TimelineEntry[]) =>
  entries
    .map((e) =>
      [`- ${e.name}, ${e.role} (${formatPeriod(e)})`, e.summary]
        .filter(Boolean)
        .join(": "),
    )
    .join("\n");

/** The site's facts as plain Markdown for AI answer engines. */
function llmsText(): string {
  const { careerStart } = site.facts;

  const facts = [
    `- 역할: ${site.role}`,
    `- 위치: ${locationLabel}`,
    careerStart && `- 경력 시작일: ${careerStart}`,
    `- 주요 기술: ${stackLabel}`,
  ].filter(Boolean);

  const projects = sideProjectsByNewest.map((project) =>
    [
      `### [${project.name}](${project.url})`,
      project.summary,
      project.results &&
        `- 성과: ${project.results.figures
          .map(({ label, value }) => `${label} ${value}`)
          .join(", ")} (${project.results.source})`,
      project.overview?.map(({ label, text }) => `- ${label}: ${text}`).join("\n"),
      `- 사용 기술: ${project.stack.join(", ")}`,
    ]
      .filter(Boolean)
      .join("\n\n"),
  );

  const links = [
    { label: "홈", href: absoluteUrl("/") },
    ...navLinks.map(({ label, href }) => ({ label, href: absoluteUrl(href) })),
    ...profileLinks,
  ].map(({ label, href }) => `- [${label}](${href})`);

  return [
    `# ${site.nameKo} (${site.name})`,
    `> ${SITE_DESCRIPTION}`,
    facts.join("\n"),
    "## About",
    `${site.about.heading.mark} ${site.about.heading.rest}`,
    ...site.about.paragraphs,
    "## Experience",
    timelineLines(site.experience),
    "## Other Experience",
    timelineLines(site.otherExperience),
    "## Education",
    timelineLines(site.education),
    "## Side Project",
    ...projects,
    "## Links",
    links.join("\n"),
  ]
    .join("\n\n")
    .concat("\n");
}

export function GET() {
  return new Response(llmsText(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
