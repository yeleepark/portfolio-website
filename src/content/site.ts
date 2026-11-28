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

  /**
   * Menu entries. Only entries with ready: true are shown, so a section can
   * be listed here before it exists and appear once its flag is flipped.
   */
  nav: [
    { label: "About", href: "#about", ready: false },
    { label: "Experience", href: "#experience", ready: false },
    { label: "Contact", href: "#contact", ready: false },
    { label: "Projects", href: "#projects", ready: false },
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

/** Menu entries that are ready to show. */
export const navLinks = site.nav.filter((item) => item.ready);
