/**
 * The Experience pages' write-ups. Names, titles and months live in site.ts;
 * this file adds what was done, keyed by the job's slug.
 */
import type { JobSlug } from "./site";

/** One step of a flow diagram. `branch` is a side path such as a failure or retry. */
export type FlowStep = { label: string; detail?: string; branch?: string };

/** A flow diagram under a project, read top to bottom. */
export type Flow = { title: string; steps: readonly FlowStep[] };

export type Project = {
  title: string;
  points: readonly string[];
  stack?: readonly string[];
  flows?: readonly Flow[];
};

/** Projects of one team or service within a job. */
export type ProjectGroup = {
  /** Left out when the job had a single service. */
  name?: string;
  period?: string;
  projects: readonly Project[];
};

export type JobDetail = {
  intro: string;
  /** Headline numbers at the top of the detail page. */
  highlights?: readonly { value: string; label: string }[];
  /** Live services of the job, shown under the intro. */
  links?: readonly { label: string; href: string }[];
  groups: readonly ProjectGroup[];
};

export const jobDetails: Readonly<Record<JobSlug, JobDetail>> = {
  // 바비톡
  babitalk: {
    intro:
      "성형·피부 시술 정보와 상담·예약을 잇는 플랫폼에서 일본·영어권·중화권 서비스를 맡고 있습니다.",
    links: [
      { label: "일본", href: "https://babitalk.com/ja" },
      { label: "영어권", href: "https://babitalk.com/en" },
      { label: "중화권 번체", href: "https://babitalk.com/zh-TW" },
      { label: "중화권 간체", href: "https://babitalk.com/zh-CN" },
    ],
    groups: [
      {
        projects: [
          {
            title: "다국어 이벤트 동시 등록·검수",
            points: [
              "언어마다 따로 하던 등록을 5개 언어의 작성·검증·제출이 한 번에 끝나는 흐름으로 다시 설계했습니다.",
              "공통 정보와 언어별 상태를 나눠 유효성 검사, 임시저장, 복원이 안정적으로 동작하는 폼 구조를 만들었습니다.",
              "흩어져 있던 언어 설정을 한곳에 모아, 언어를 추가할 때 고칠 곳을 줄였습니다.",
              "AI 번역 결과를 불러와 검토하고 등록하는 흐름과 운영 Admin의 언어별 검수 화면까지 구현했습니다.",
            ],
            stack: ["React Hook Form", "TypeScript"],
            flows: [
              {
                title: "등록에서 검수까지",
                steps: [
                  {
                    label: "등록 시작",
                    detail: "서버에 저장된 임시저장본이 있는지 먼저 확인합니다.",
                    branch: "있으면 불러오기와 새로 작성 중에서 고릅니다.",
                  },
                  {
                    label: "언어 선택",
                    detail: "새 이벤트를 만들거나, 기존 이벤트에 언어를 추가합니다.",
                  },
                  {
                    label: "AI 번역 불러오기",
                    detail: "언어를 추가할 때 번역 결과로 언어별 폼을 미리 채웁니다.",
                    branch: "실패하면 같은 단계에 머물러 다시 요청합니다.",
                  },
                  {
                    label: "언어 탭 폼 작성",
                    detail: "탭을 바꿀 때 지금 탭 값은 보관하고 다음 탭 값은 복원합니다.",
                    branch: "페이지를 떠나면 모든 언어를 임시저장할지 묻습니다.",
                  },
                  {
                    label: "전체 언어 검증",
                    detail: "고른 언어를 정해진 순서로 한 번에 검사합니다.",
                    branch: "미완성 언어 탭으로 이동해 빠진 항목에 포커스합니다.",
                  },
                  {
                    label: "언어별 광고 설정",
                    detail: "입찰·기간·예산을 언어마다 따로 정합니다.",
                  },
                  {
                    label: "한 번에 검수 요청",
                    detail: "모든 언어를 요청 한 번으로 제출합니다.",
                  },
                  {
                    label: "Admin 언어별 검수",
                    detail: "언어마다 한 줄로 보고, 연결된 다른 언어 이벤트를 함께 확인합니다.",
                    branch: "반려된 언어만 고쳐 다시 제출합니다.",
                  },
                ],
              },
              {
                title: "언어별 폼 상태",
                steps: [
                  {
                    label: "공통 정보",
                    detail: "카테고리와 결제 설정은 모든 언어에 함께 적용합니다.",
                  },
                  {
                    label: "지금 보는 탭",
                    detail: "React Hook Form이 입력과 오류를 관리합니다.",
                  },
                  {
                    label: "나머지 탭",
                    detail: "언어별 값을 스토어에 보관해 단계를 넘어가도 유지합니다.",
                  },
                  {
                    label: "언어별 검증",
                    detail: "언어마다 글자 수 기준을 달리 두고 입력 완료·미입력을 탭에 표시합니다.",
                  },
                  {
                    label: "임시저장과 복원",
                    detail: "모든 언어의 값을 서버에 저장하고, 목록에서 다시 불러옵니다.",
                  },
                ],
              },
            ],
          },
          {
            title: "실시간 채팅 상담과 공통 채팅 SDK",
            points: [
              "여러 서비스가 함께 쓰는 채팅 SDK를 설계·개발해 패키지로 배포했습니다.",
              "소켓 이벤트를 상태와 잇는 구조를 만들고, 인증 처리는 어댑터로 분리해 서비스마다 다르게 붙일 수 있게 했습니다.",
              "실패한 이미지를 보관한 원본으로 다시 보내는 재전송과 가상 스크롤로 전송 안정성과 긴 대화의 렌더링 성능을 높였습니다.",
            ],
            stack: ["AWS Chime SDK", "WebSocket", "Zustand", "Vitest", "Testing Library"],
            flows: [
              {
                title: "SDK 구조",
                steps: [
                  {
                    label: "호스트 앱",
                    detail: "SDK를 초기화하며 인증·토스트 어댑터를 넘깁니다.",
                  },
                  {
                    label: "인증 어댑터",
                    detail: "토큰·헤더·로그인 처리를 서비스마다 다르게 구현합니다.",
                    branch: "401이면 토큰을 갱신하고 한 번 더 요청합니다.",
                  },
                  {
                    label: "서비스 팩토리",
                    detail: "서비스를 만들고 상태를 갱신하는 콜백을 주입합니다.",
                  },
                  {
                    label: "실시간 소켓",
                    detail: "Chime 메시징 세션을 열고 만료 전에 갱신합니다.",
                    branch: "끊기면 간격을 늘려 가며 최대 3번 다시 연결합니다.",
                  },
                  {
                    label: "이벤트 디스패처",
                    detail: "소켓 이벤트를 메시지·읽음 이벤트로 바꾸고 중복을 거릅니다.",
                  },
                  {
                    label: "Zustand 스토어",
                    detail: "메시지·채팅방·안 읽은 수 상태를 갱신합니다.",
                  },
                  {
                    label: "UI 컴포넌트·훅",
                    detail: "가상 스크롤 목록이 상태를 구독해 그립니다.",
                  },
                ],
              },
              {
                title: "이미지 메시지 전송",
                steps: [
                  {
                    label: "파일 검사",
                    detail: "형식과 15MB 제한을 확인하고 HEIC는 JPEG로 바꿉니다.",
                    branch: "맞지 않으면 이유를 안내하고 멈춥니다.",
                  },
                  {
                    label: "먼저 보여 주기",
                    detail: "미리보기로 전송 중 메시지를 바로 띄우고 원본을 보관합니다.",
                  },
                  {
                    label: "업로드",
                    detail: "썸네일 생성과 업로드 주소 발급을 병렬로 처리한 뒤 원본과 썸네일을 올립니다.",
                    branch: "실패하면 실패로 표시하고, 누르면 보관한 원본으로 여기부터 다시 보냅니다.",
                  },
                  {
                    label: "소켓 전송",
                    detail: "받은 메시지 ID로 임시 ID를 바꿉니다.",
                  },
                  {
                    label: "확정",
                    detail: "실시간으로 돌아온 메시지와 맞춰 최종 이미지로 바꿉니다.",
                  },
                ],
              },
            ],
          },
          {
            title: "글로벌 매거진과 리치 텍스트 에디터",
            points: [
              "콘텐츠 작성·발행부터 웹과 앱 웹뷰에서 읽는 화면까지 전체 흐름을 개발했습니다.",
              "표, 링크, 이미지, 유튜브를 편집할 수 있는 에디터를 직접 만들었습니다.",
              "한글·다국어 입력에서 생기던 IME 조합과 커서 문제를 해결했습니다.",
            ],
            stack: ["Slate"],
            flows: [
              {
                title: "작성에서 읽기까지",
                steps: [
                  {
                    label: "Admin 에디터 작성",
                    detail: "표·링크·이미지·유튜브를 편집하고, 유튜브 주소는 자동으로 임베드합니다.",
                  },
                  {
                    label: "콘텐츠 저장",
                    detail: "문서를 Slate JSON으로 저장합니다.",
                  },
                  {
                    label: "글로벌 웹에서 읽기",
                    detail: "같은 JSON을 웹과 앱 웹뷰 화면으로 그립니다.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  // 메가존클라우드
  "megazone-cloud": {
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

/** Where a job's detail page is. */
export const jobPath = (slug: JobSlug) => `/experience/${slug}`;
