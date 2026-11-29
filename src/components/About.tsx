import { site } from "@/content/site";
import { CareerYear } from "./CareerYear";
import { Reveal } from "./Reveal";

/** The About page: the heading large, the introduction in a narrow column under it. */
export function About() {
  const { heading, paragraphs } = site.about;

  return (
    <main
      aria-labelledby="about-title"
      className="flex flex-1 flex-col justify-center py-[clamp(40px,8vh,96px)]"
    >
      <Reveal inView className="mb-[clamp(20px,4vh,40px)]">
        <p className="m-0 font-mono text-xs text-muted">About</p>
      </Reveal>

      <div className="grid grid-cols-12 gap-x-5 gap-y-[clamp(28px,5vh,56px)] border-t border-line pt-[clamp(28px,5vh,56px)]">
        <Reveal className="col-span-full min-[1001px]:col-[1/11]">
          <h1
            id="about-title"
            className="m-0 font-display text-[clamp(32px,5vw,68px)] font-bold leading-[1.18] tracking-[-0.04em] text-balance [word-break:keep-all]"
          >
            <span className="pain" tabIndex={0}>
              {heading.pain}
            </span>{" "}
            {heading.rest}
          </h1>
        </Reveal>

        <Reveal
          delay={0.12}
          className="col-span-full flex max-w-[60ch] flex-col gap-5 min-[1001px]:col-[5/12]"
        >
          <p className="m-0 text-[16px] leading-[1.8] [word-break:keep-all]">
            안녕하세요, <CareerYear /> 프론트엔드 개발자 {site.nameKo}입니다.
          </p>
          {paragraphs.map((text) => (
            <p key={text} className="m-0 text-[16px] leading-[1.8] [word-break:keep-all]">
              {text}
            </p>
          ))}
        </Reveal>
      </div>
    </main>
  );
}
