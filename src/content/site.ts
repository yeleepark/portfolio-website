import type { StaticImageData } from "next/image";
import type { JobSlug, ProjectSlug } from "./slugs";
import darkMode from "@/assets/megabobs/dark-mode.png";
import desktopGrid from "@/assets/megabobs/desktop-grid.png";
import firstVersion from "@/assets/megabobs/first-version.png";
import mobile from "@/assets/megabobs/mobile.png";
import pick from "@/assets/megabobs/pick.png";

/** Numbers shown large at the top of a detail page, with where they come from. */
export type ProjectResults = {
  source: string;
  figures: readonly { value: string; label: string }[];
};

/**
 * The write-up on a project's detail page. Each block is one full-screen page;
 * `id` is its anchor in the table of contents.
 */
export type ProjectStory = readonly {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  /** Labelled rows. A secret row stays blurred until pointed at or focused. */
  items?: readonly { label: string; text: string; secret?: boolean }[];
  /** Screenshots beside the text. `portrait` keeps a phone screen narrow. */
  shots?: readonly {
    image: StaticImageData;
    caption: string;
    portrait?: boolean;
  }[];
}[];

const megabobsStory: ProjectStory = [
  {
    id: "why",
    title: "만든 이유",
    paragraphs: [
      "구내식당 메뉴는 당일에 식당에 가거나, 식당 안 작은 게시판에 붙은 종이를 봐야만 알 수 있었습니다. 매번 불편했고 다른 직원들도 같을 것 같아, 메가존클라우드 구내식당 메뉴판 메가밥스를 만들었습니다.",
      "처음에는 한 주의 식단과 코스별 메뉴, 포장 메뉴를 볼 수 있는 점심 메뉴판으로 만들어 사내에 공유했습니다.",
    ],
    shots: [{ image: firstVersion, caption: "처음 출시한 버전(v0.0.1)" }],
  },
  {
    id: "renewal",
    title: "리뉴얼한 이유",
    paragraphs: [
      "매일 직원 수백 명이 들어오는데, 단순한 메뉴판으로만 쓰기에는 아까웠습니다. 더 유용한 정보를 담고 사용성도 개선하고 싶어 리뉴얼했습니다.",
    ],
  },
  {
    id: "work",
    title: "리뉴얼 이후 맡은 일",
    items: [
      {
        label: "식단표",
        text: "주간 날짜 이동과 오늘 버튼을 두고 화면 크기에 따라 구성을 나눴습니다. 데스크탑은 세 코스를 한눈에 비교하는 3단 그리드, 모바일은 한 번에 한 코스에 집중하는 탭입니다.",
      },
      {
        label: "상태 안내",
        text: "들어오자마자 지금 먹을 수 있는지 알도록 운영 시간과 휴무 여부를 실시간으로 보여 주고, 시간대와 휴무일에 맞춘 문구와 빈 화면을 만들었습니다.",
      },
      {
        label: "식전 픽",
        text: "동료들의 선택을 참고할 수 있도록, 점심 전에 먹을 코스를 로그인 없이 고르고 결과를 바로 보는 기능을 만들었습니다.",
      },
      {
        label: "메뉴 공유",
        text: "선택한 날짜가 URL에 남게 해, 링크 하나로 동료에게 그날 메뉴를 보낼 수 있습니다.",
      },
      {
        label: "다크 모드",
        text: "라이트·다크 테마를 앱 전체에 적용하고, 선택한 테마가 다음 접속에도 유지되게 했습니다.",
      },
    ],
    shots: [
      { image: desktopGrid, caption: "데스크탑: 코스 3단 그리드" },
      { image: mobile, caption: "모바일: 코스 탭으로 한 코스씩 봅니다", portrait: true },
      { image: pick, caption: "식전 픽: 코스마다 고른 인원이 보입니다" },
      { image: darkMode, caption: "다크 모드" },
    ],
  },
  {
    id: "operation",
    title: "버전 관리와 운영",
    paragraphs: [
      "리뉴얼을 거치며 만들고 끝내는 대신, 버전 단위로 고치고 알리는 방식으로 운영했습니다.",
    ],
    items: [
      {
        label: "버전",
        text: "main에 병합하면 버전이 자동으로 올라가게 만들고, v1.0.0과 v1.1.0 업데이트를 공지로 안내했습니다.",
      },
      {
        label: "공지",
        text: "공지 목록·상세 화면과 새 글 알림 표시를 만들고, 글도 직접 썼습니다.",
      },
      {
        label: "데이터",
        text: "Google Analytics 4를 연동해 사용 흐름을 보고, 봇 이벤트는 걸러냈습니다.",
      },
      {
        label: "품질",
        text: "Vitest 테스트 환경을 두고, CodeRabbit 코드 리뷰와 Lighthouse 점수 측정을 자동화했습니다.",
      },
      {
        label: "서비스",
        text: "피드백 창, 검색 최적화, 이용약관·개인정보처리방침 페이지를 갖췄습니다.",
      },
    ],
  },
  {
    id: "easter-eggs",
    title: "이스터 에그",
    paragraphs: [
      "점심 메뉴를 보러 온 김에 한 번 웃을 수 있도록 곳곳에 숨겨 두었습니다. 흐린 부분을 가리키거나 누르면 찾는 방법이 보입니다.",
    ],
    items: [
      { label: "음식 비", text: "코스 이름을 연달아 5번 누르기", secret: true },
      { label: "비행기", text: "휴무일 화면을 눌러 보기", secret: true },
      { label: "콘솔 아트", text: "개발자 도구 콘솔 열기", secret: true },
    ],
  },
];

/** One line of a career or education timeline. Months are "YYYY-MM". */
export type TimelineEntry = {
  /** Company or school. */
  name: string;
  /** Job title, or major and degree. */
  role: string;
  start: string;
  /** null while it is still going on. */
  end: string | null;
  summary?: string;
  /** What the timeline rail calls the two ends, when the list's usual words do not fit. */
  events?: { start: string; end: string };
};

/** A development job. Its slug ties it to the detail page's write-up. */
export type Job = TimelineEntry & { slug: JobSlug };

/** Development jobs, newest first. */
const experience: readonly Job[] = [
  {
    slug: "babitalk",
    name: "바비톡",
    role: "Frontend Developer",
    start: "2025-09",
    end: null,
    summary: "뷰티·의료 정보 플랫폼의 일본·영어권·중화권 서비스를 개발합니다.",
  },
  {
    slug: "megazone-cloud",
    name: "메가존클라우드",
    role: "Frontend Developer",
    start: "2021-01",
    end: "2025-09",
    summary:
      "도메인·호스팅 서비스 호스팅케이알의 Next.js 전환과 B2B SaaS 관리 플랫폼 Megazone PoPs를 개발했습니다.",
  },
];

/** Jobs outside development, newest first. */
const otherExperience: readonly TimelineEntry[] = [
  {
    name: "더 포스트",
    role: "Video Editor",
    start: "2018-03",
    end: "2019-12",
    summary:
      "4명에서 15명으로 성장한 TVCF 포스트 프로덕션의 창립 멤버입니다. 한 프레임을 다듬던 감각으로 이제 UI/UX의 작은 디테일까지 챙깁니다.",
  },
];

/** Newest first. The Education section stays hidden while this is empty. */
const education: readonly TimelineEntry[] = [
  {
    name: "KH정보교육원",
    role: "웹기반 전문 개발자 양성과정 수료",
    events: { start: "교육 시작", end: "수료" },
    start: "2020-04",
    end: "2020-11",
    summary: "대학과 영상 일을 하면서 생긴 관심을 직업으로 이어 가기 위해 개발을 본격적으로 배웠습니다.",
  },
  {
    name: "중앙대학교",
    role: "공연영상창작학부 사진전공 졸업",
    start: "2012-03",
    end: "2018-02",
    summary:
      "세부 전공은 디지털 미디어입니다. 인터랙티브 미디어를 공부하고 제 작업을 담은 포트폴리오 사이트를 만들면서 프로그래밍에 관심을 갖게 되었습니다.",
  },
];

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
   * The About page. The page puts a greeting with the career year (worked out
   * from facts.careerStart) above the paragraphs.
   */
  about: {
    /** `mark` is underlined like the answer in the home headline. */
    heading: { mark: "불편한 건", rest: "제가 먼저 못 견딥니다." },
    paragraphs: [
      "버튼 하나의 어색함이나 손으로 반복하는 작업도 쉽게 지나치지 못합니다. 더 나은 방법을 먼저 제안하고, 말로 전하기 어려울 때는 직접 만들어 보여 드립니다.",
      "화면은 동작하는 것만으로 충분하지 않다고 생각합니다. 사용하시는 분이 편하다고 느끼고, 함께 일하는 동료가 써 보고 싶다고 말할 때 가장 큰 보람을 느낍니다.",
    ],
  },

  /** Newest first, shown under the introduction on the About page. */
  experience,
  otherExperience,
  education,

  /**
   * Menu entries, one page each. Only entries with ready: true are shown, so a
   * page can be listed here before it exists and appear once its flag is flipped.
   */
  nav: [
    { label: "About", href: "/about", ready: true },
    { label: "Experience", href: "/experience", ready: true },
    { label: "Side Project", href: "/side-project", ready: true },
    { label: "Contact", href: "/contact", ready: true },
  ],

  /**
   * Side projects. The list page shows name, oneLine, since and stack; the
   * detail page (/side-project/[slug]) shows the rest.
   * `since` is the first release as "YYYY-MM". With a null `linkLabel` the
   * detail page shows the address itself as the link text.
   */
  sideProjects: [
    {
      slug: "megabobs",
      name: "메가밥스",
      oneLine: "구내식당 메뉴를 미리 볼 수 있는 점심 메뉴판",
      since: "2025-09",
      url: "https://megabobs.vercel.app",
      linkLabel: "메가밥스 보러가기" as string | null,
      summary:
        "메가존클라우드 구내식당의 주간 식단, 코스별 메뉴, 포장 메뉴, 실시간 운영 상태를 식당에 가지 않고 확인하는 점심 메뉴판입니다.",
      story: megabobsStory as ProjectStory | null,
      overview: [
        { label: "역할", text: "UI/UX 전체, 리뉴얼 개발" },
        { label: "제외 범위", text: "메뉴 크롤링" },
      ] as readonly { label: string; text: string }[] | null,
      results: {
        source: "측정 기간 2026년 4월부터 9월까지, Google Analytics",
        figures: [
          { value: "약 2,100명", label: "6개월 누적 방문자" },
          { value: "820명", label: "9월 월 활성 사용자" },
        ],
      } as ProjectResults | null,
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Zustand",
        "Supabase",
        "MCP",
        "Vitest",
        "Vercel",
      ],
    },
    {
      slug: "oddkit",
      name: "Oddkit",
      oneLine: "개발·QA에 반복되는 작업을 모은 브라우저 도구 10종",
      since: "2026-07",
      url: "https://oddkit.tools",
      linkLabel: null as string | null,
      story: null as ProjectStory | null,
      summary:
        "개발·QA 중에 더미 이미지, 이미지 변환, JSON 정리처럼 반복되는 작업마다 검색해서 쓰던 불편을 없애려고 만든 도구 모음입니다. 10가지 도구를 브라우저에서 바로 쓸 수 있고, 파일은 서버로 올라가지 않습니다.",
      overview: null as readonly { label: string; text: string }[] | null,
      results: null as ProjectResults | null,
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "next-intl",
        "Canvas API",
        "Sharp",
        "Jest",
        "Vercel",
      ],
    },
  ],

  facts: {
    location: { city: "Seoul", country: "KR" },
    stack: ["React", "Next.js", "TypeScript"],
    /**
     * First working day, as "YYYY-MM-DD". While this is null the page shows
     * the "N년 N개월 N일차" placeholder.
     */
    careerStart: "2021-01-04" as string | null,
  },

  /**
   * Profile links on the About and Contact pages. A link with a null url is not
   * rendered. The email address shows on the Contact page only.
   */
  links: {
    email: "dev.yelee@gmail.com" as string | null,
    github: "https://github.com/yeleepark",
    linkedin: "https://www.linkedin.com/in/yeleepark/" as string | null,
  },
} as const;

/** Fails to compile when a project's slug is missing from slugs.ts. */
export const listedProjectSlugs: readonly ProjectSlug[] = site.sideProjects.map(
  (p) => p.slug,
);

/** Menu entries that are ready to show. */
export const navLinks = site.nav.filter((item) => item.ready);

/** Profile links that have a url. */
export const profileLinks = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
].filter((l): l is { label: string; href: string } => Boolean(l.href));

/** "https://github.com/me/" -> "github.com/me" */
const bareAddress = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** The rows of the Contact page: email first when set, then the profile links. */
export const contactLinks = [
  ...(site.links.email
    ? [{ label: "Email", href: `mailto:${site.links.email}`, text: String(site.links.email) }]
    : []),
  ...profileLinks.map((link) => ({ ...link, text: bareAddress(link.href) })),
];

export const locationLabel = `${site.facts.location.city}, ${site.facts.location.country}`;

export const stackLabel = site.facts.stack.join(", ");

/** Side projects, newest first by `since`, for anything that lists them. */
export const sideProjectsByNewest = [...site.sideProjects].sort((a, b) =>
  b.since.localeCompare(a.since),
);

/** "2021.01 – 2025.09", or "2025.09 – 현재" while it is still going on. */
export function formatPeriod({ start, end }: TimelineEntry): string {
  return `${formatSince(start)} – ${end ? formatSince(end) : "현재"}`;
}

/** The element id of a timeline entry; start months do not repeat. */
export function entryId({ start }: TimelineEntry): string {
  return `entry-${start}`;
}

/** "2026-07" -> "2026.07" */
export function formatSince(since: string): string {
  return since.replace("-", ".");
}
