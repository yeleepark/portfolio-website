import { site } from "@/content/site";
import { CodeBlock } from "./CodeBlock";
import { Facts } from "./Facts";
import { Reveal } from "./Reveal";

/**
 * 12-column grid. From 1001px up the headline and code sit in columns 1-8 and
 * the facts drop to the bottom right of the same row as the code. Below that
 * everything stacks.
 */
export function Hero() {
  const { headline } = site;

  return (
    <main
      id="hero"
      className="grid flex-1 grid-cols-12 content-center gap-x-5 pb-[clamp(24px,3vw,36px)] pt-[clamp(16px,2.4vw,28px)]"
    >
      <Reveal
        as="p"
        className="col-span-full mb-[clamp(16px,2.4vh,28px)] flex flex-wrap gap-3 font-mono text-xs text-muted min-[1001px]:col-[1/9] min-[1001px]:row-start-1"
      >
        <span>{site.role}</span>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{site.name}</span>
      </Reveal>

      <h1 className="col-span-full m-0 font-display text-[clamp(36px,8.4vw,80px)] font-bold leading-[1.08] tracking-[-0.04em] [word-break:keep-all] min-[1001px]:col-[1/9] min-[1001px]:row-start-2 min-[1001px]:text-[clamp(36px,6.1vw,88px)]">
        <Reveal as="span" delay={0.12} className="block">
          <span className="pain-wrap">
            <span className="pain" tabIndex={0}>
              {headline.pain}
            </span>
            <span className="pain-hint" aria-hidden="true">
              <span className="pain-hint-hover">마우스를 올려보세요</span>
              <span className="pain-hint-touch">눌러보세요</span>
            </span>
          </span>
          {headline.lead}
        </Reveal>
        <Reveal as="span" delay={0.24} className="block pl-[clamp(0px,8.6vw,124px)]">
          <span className="make">{headline.make}</span>
        </Reveal>
      </h1>

      <Reveal
        delay={0.4}
        className="col-span-full mt-[clamp(24px,4.4vh,48px)] min-[1001px]:col-[1/9] min-[1001px]:row-start-3 min-[1001px]:max-w-[640px]"
      >
        <CodeBlock />
      </Reveal>

      <Reveal
        delay={0.3}
        className="col-span-full mt-[clamp(28px,5vh,44px)] min-[1001px]:col-[9/13] min-[1001px]:row-start-3 min-[1001px]:mt-0 min-[1001px]:self-end min-[1001px]:justify-self-end"
      >
        <Facts />
      </Reveal>
    </main>
  );
}
