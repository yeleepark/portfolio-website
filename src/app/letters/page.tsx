import type { Metadata } from "next";
import { Suspense } from "react";
import { Letters } from "@/components/Letters";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";
import { getNotes } from "@/lib/notes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Letters",
  description: `${site.nameKo}에게 익명으로 편지를 남길 수 있어요. 편지가 한 통 늘 때마다 하늘에 별(낮에는 종이비행기)이 하나씩 떠요.`,
  ...pageMetadata("/letters"),
};

export default function LettersPage() {
  return (
    <main
      aria-labelledby="letters-title"
      className="flex flex-1 flex-col py-[clamp(28px,5vh,56px)]"
    >
      <Reveal className="mb-[clamp(16px,3vh,28px)]">
        <h1 id="letters-title" className="m-0 font-mono text-xs font-normal text-muted">
          Letters
        </h1>
        <p className="mb-0 mt-3 max-w-[34ch] font-display text-[clamp(22px,3.2vw,40px)] font-bold leading-[1.25] tracking-[-0.02em]">
          편지 한 통에 하나씩, <br />
          {site.nameKo}의 하늘
        </p>
        <p className="mb-0 mt-3 max-w-[52ch] text-sm text-muted">
          저에게 익명으로 편지를 남길 수 있어요. 편지가 한 통 늘 때마다 하늘에 별(낮에는 종이비행기)이 하나 떠올라요.
          눌러서 다른 사람이 남긴 편지를 읽어 보세요. 사진도 함께 보낼 수 있어요.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <Suspense fallback={<div className="sky h-[min(74svh,700px)] min-h-[420px] rounded-sm" />}>
          <Sky />
        </Suspense>
      </Reveal>
    </main>
  );
}

async function Sky() {
  const notes = await getNotes();
  return <Letters notes={notes} ownerName={site.nameKo} />;
}
