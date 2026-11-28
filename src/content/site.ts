/** Everything editable on the page lives here. */
export const site = {
  mark: "박서윤 포트폴리오",
  role: "Frontend Developer",
  name: "Seoyoon Park",
  /** Fallback copyright year for the prerendered HTML; the page shows the current year. */
  year: 2026,

  headline: {
    pain: "불편함",
    lead: "을 발견하면,",
    make: "일단 만듭니다.",
  },

  nav: [
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  facts: {
    basedIn: "Seoul, KR",
    stack: "React, Next.js",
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
