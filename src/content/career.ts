/**
 * The Experience pages' write-ups. Names, titles and months live in site.ts;
 * this file adds what was done, keyed by the entry's start month.
 */

export type Project = {
  title: string;
  points: readonly string[];
  stack?: readonly string[];
};

/** Projects of one team or service within a job. */
export type ProjectGroup = {
  /** Left out when the job had a single service. */
  name?: string;
  period?: string;
  projects: readonly Project[];
};

export type JobDetail = {
  /** The detail page lives at /experience/[slug]. */
  slug: string;
  intro: string;
  /** Headline numbers at the top of the detail page. */
  highlights?: readonly { value: string; label: string }[];
  groups: readonly ProjectGroup[];
};

export const jobDetails: Readonly<Record<string, JobDetail>> = {
  // 바비톡
  "2025-09": {
    slug: "babitalk",
    intro:
      "성형·피부 시술 정보와 상담·예약을 잇는 플랫폼에서 일본·영어권·중화권 서비스를 맡고 있습니다.",
    highlights: [{ value: "8개 → 2개", label: "언어 추가 시 수정 파일" }],
    groups: [
      {
        projects: [
          {
            title: "다국어 이벤트 동시 등록·검수",
            points: [
              "언어마다 따로 하던 등록을 5개 언어의 작성·검증·제출이 한 번에 끝나는 흐름으로 다시 설계했습니다.",
              "공통 정보와 언어별 상태를 나눠 유효성 검사, 임시저장, 복원이 안정적으로 동작하는 폼 구조를 만들었습니다.",
              "국가별 설정을 한곳에 모아, 언어를 추가할 때 고치는 파일을 8개에서 2개로 줄였습니다.",
              "AI 번역 결과를 불러와 검토하고 등록하는 흐름과 운영 Admin의 언어별 검수 화면까지 구현했습니다.",
            ],
            stack: ["React Hook Form", "TypeScript"],
          },
          {
            title: "실시간 채팅 상담과 공통 채팅 SDK",
            points: [
              "여러 서비스가 함께 쓰는 채팅 SDK를 설계·개발해 패키지로 배포했습니다.",
              "소켓 이벤트를 상태와 잇는 구조를 만들고, 인증 처리는 어댑터로 분리해 서비스마다 다르게 붙일 수 있게 했습니다.",
              "이미지 업로드 재시도와 가상 스크롤로 전송 안정성과 긴 대화의 렌더링 성능을 높였습니다.",
            ],
            stack: ["AWS Chime SDK", "WebSocket", "Zustand", "Vitest", "Testing Library"],
          },
          {
            title: "글로벌 매거진과 리치 텍스트 에디터",
            points: [
              "콘텐츠 작성·발행부터 웹과 앱 웹뷰에서 읽는 화면까지 전체 흐름을 개발했습니다.",
              "표, 링크, 이미지, 유튜브를 편집할 수 있는 에디터를 직접 만들었습니다.",
              "한글·다국어 입력에서 생기던 IME 조합과 커서 문제를 해결했습니다.",
            ],
            stack: ["Slate"],
          },
        ],
      },
    ],
  },
  // 메가존클라우드
  "2021-01": {
    slug: "megazone-cloud",
    intro: "B2C 도메인·호스팅 서비스와 B2B SaaS 관리 플랫폼의 프론트엔드를 개발했습니다.",
    highlights: [
      { value: "5초 → 0.5초", label: "메인 페이지 속도" },
      { value: "12분 → 5분 미만", label: "배포 시간" },
      { value: "9.18MB → 1.58MB", label: "공통 UI 번들 크기" },
    ],
    groups: [
      {
        name: "Megazone PoPs",
        period: "2024.12 – 2025.09",
        projects: [
          {
            title: "모노레포 전환과 타입 시스템 도입",
            points: [
              "프론트엔드 앱 3개를 모노레포로 합쳐 설정과 코드를 함께 쓰게 했습니다.",
              "JavaScript 프로젝트에 TypeScript를 점진적으로 도입하고, lint·포맷·경로 별칭을 표준화했습니다.",
            ],
            stack: ["TypeScript", "ESLint", "Prettier"],
          },
          {
            title: "비용 관리 기능(Beta)",
            points: [
              "비용 흐름과 집계를 보여 주는 대시보드를 구현했습니다.",
              "결제카드 등록과 비용 자동 연결 규칙 설정 화면을 만들었습니다.",
              "CSV·엑셀·인보이스 등록 흐름을 설계하고, 대량 데이터 목록의 렌더링을 최적화했습니다.",
            ],
            stack: ["ApexCharts", "React Hook Form", "Yup", "React Virtualized"],
          },
        ],
      },
      {
        name: "호스팅케이알",
        period: "2021.08 – 2024.12",
        projects: [
          {
            title: "메인·서비스 소개 페이지 전환",
            points: [
              "JSP를 Next.js로 옮기고 SSR/SSG를 적용해 메인 페이지 속도를 5초에서 0.5초로 줄였습니다.",
              "다국어를 지원하고 30개가 넘는 페이지를 반응형으로 만들었습니다.",
            ],
            stack: ["Next.js", "next-i18next"],
          },
          {
            title: "도메인 검색",
            points: [
              "SSR 전환으로 검색 노출을 개선하고, 검색 필터를 설계·구현했습니다.",
              "서버 데이터 캐싱으로 중복 호출을 없애고 렌더링을 줄였습니다.",
            ],
            stack: ["Next.js", "TanStack Query", "Zustand"],
          },
          {
            title: "나의 서비스 페이지",
            points: [
              "이용 현황 대시보드와 DNS 레코드·파킹·포워딩 설정 화면을 만들었습니다.",
              "실시간 검사와 안내 문구로 설정 입력 실수를 막았습니다.",
            ],
            stack: ["Recharts", "React Hook Form", "Yup"],
          },
          {
            title: "공통 UI와 배포 환경",
            points: [
              "공통 UI 라이브러리를 만들고 문서화했으며, 번들 크기를 9.18MB에서 1.58MB로 줄였습니다.",
              "Jenkins 배포를 파이프라인 기반으로 바꿔 12분에서 5분 미만으로 단축하고, 브랜치별 미리보기 환경을 만들었습니다.",
            ],
            stack: ["MUI", "Storybook", "Rollup", "AWS S3", "CloudFront", "Bitbucket Pipelines", "Amplify"],
          },
        ],
      },
    ],
  },
};

/** Where an entry's detail page is. */
export const jobPath = (slug: string) => `/experience/${slug}`;
