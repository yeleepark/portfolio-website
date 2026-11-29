/** Everything editable on the page lives here. */
export const site = {
  mark: "박서윤 포트폴리오",
  role: "Frontend Developer",
  name: "Seoyoon Park",
  nameKo: "박서윤",
  /** Fallback copyright year for the prerendered HTML; the page shows the current year. */
  year: 2026,

  headline: {
    pain: "불편함",
    lead: "을 발견하면,",
    make: "일단 만듭니다.",
  },

  /**
   * Menu entries, one page each. Only entries with ready: true are shown, so a
   * page can be listed here before it exists and appear once its flag is flipped.
   */
  nav: [
    { label: "About", href: "/about", ready: false },
    { label: "Experience", href: "/experience", ready: false },
    { label: "Contact", href: "/contact", ready: false },
    { label: "Side Project", href: "/side-project", ready: true },
  ],

  /**
   * Side projects. The list page shows slug, name, oneLine, period and stack;
   * the detail page (/side-project/[slug]) shows the rest.
   * `since` is the first release as "YYYY-MM"; ongoing adds "진행 중" after it.
   * `renewedAt` is an optional "YYYY-MM" shown on the detail page.
   * `draft: true` marks the detail page as still being written (a pencil icon).
   */
  sideProjects: [
    {
      slug: "megabobs",
      name: "메가밥스",
      oneLine: "구내식당 메뉴를 미리 볼 수 있는 점심 메뉴판",
      since: "2025-09",
      renewedAt: "2026-04" as string | null,
      ongoing: true,
      draft: true,
      url: "https://megabobs.vercel.app",
      summary:
        "구내식당 메뉴를 종이로만 볼 수 있어서, 식당에 가야만 오늘 메뉴를 알 수 있었습니다. 주간 식단, 코스별 메뉴, 포장 메뉴, 실시간 운영 상태를 한 화면에서 볼 수 있는 점심 메뉴판으로 만들어 사내에 공유했고, 버전별 업데이트와 공지를 직접 운영했습니다.",
      metric:
        "리뉴얼(2026.04) 이후 6개월간 누적 방문자 약 2,100명 · 9월 월 활성 사용자 820명 (Google Analytics, 2026.04–09)",
      stack: ["Next.js", "React", "Vercel"],
    },
    {
      slug: "oddkit",
      name: "Oddkit",
      oneLine: "개발·QA에 반복되는 작업을 모은 브라우저 도구 10종",
      since: "2026-07",
      renewedAt: null as string | null,
      ongoing: true,
      draft: true,
      url: "https://oddkit.tools",
      summary:
        "개발·QA 중에 더미 이미지, 이미지 변환, JSON 정리처럼 반복되는 작업마다 검색해서 쓰던 불편을 없애려고 만든 도구 모음입니다. 10가지 도구를 브라우저에서 바로 쓸 수 있고, 파일은 서버로 올라가지 않습니다.",
      metric: null as string | null,
      stack: ["Next.js", "TypeScript"],
    },
  ],

  facts: {
    location: { city: "Seoul", country: "KR" },
    stack: ["React", "Next.js"],
    /**
     * First working day, as "YYYY-MM-DD". While this is null the page shows
     * the "N년 N개월 N일차" placeholder.
     */
    careerStart: "2021-01-04" as string | null,
  },

  /** Footer links. A link with a null url is not rendered. */
  links: {
    github: "https://github.com/yeleepark",
    linkedin: "https://www.linkedin.com/in/yeleepark/" as string | null,
  },
} as const;

/** Menu entries that are ready to show. */
export const navLinks = site.nav.filter((item) => item.ready);

/** Footer links that have a url. */
export const profileLinks = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
].filter((l): l is { label: string; href: string } => Boolean(l.href));

export const locationLabel = `${site.facts.location.city}, ${site.facts.location.country}`;

export const stackLabel = site.facts.stack.join(", ");

/** "2026-07" -> "2026.07" */
export function formatSince(since: string): string {
  return since.replace("-", ".");
}

/** "2026.07 – 진행 중", or just the start while it is not ongoing. */
export function formatPeriod(project: { since: string; ongoing: boolean }): string {
  return project.ongoing
    ? `${formatSince(project.since)} – 진행 중`
    : formatSince(project.since);
}
