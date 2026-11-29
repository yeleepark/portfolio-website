import Image from "next/image";
import type { ProjectStory as Story } from "@/content/site";

type Shots = NonNullable<Story[number]["shots"]>;

/** A link to every page of the write-up, in reading order. */
export function ProjectToc({ story }: { story: Story }) {
  return (
    <nav aria-label="목차">
      <ol className="m-0 list-none border-t border-line p-0">
        {story.map((block, i) => (
          <li key={block.id} className="border-b border-line">
            <a
              href={`#${block.id}`}
              className="group flex items-baseline gap-4 py-3 text-ink no-underline transition-colors duration-200 hover:text-accent focus-visible:text-accent"
            >
              <span className="font-mono text-[11px] tabular-nums text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-[clamp(20px,2.2vw,28px)] font-bold leading-[1.35] tracking-[-0.03em]">
                {block.title}
              </span>
              <span
                aria-hidden="true"
                className="ml-auto font-mono text-[12px] transition-transform duration-200 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Screenshots({ shots }: { shots: Shots }) {
  const several = shots.length > 1;

  return (
    <div className={`grid items-start gap-5 ${several ? "min-[601px]:grid-cols-2" : ""}`}>
      {shots.map((shot) => (
        <figure key={shot.caption} className="m-0">
          {/* The thumbnail has to fit the screen, so it opens at full size. */}
          <a
            href={shot.image.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block max-w-full"
          >
            <Image
              src={shot.image}
              alt={`${shot.caption} (원본 크기로 보기)`}
              sizes={shot.portrait ? "300px" : "(min-width: 1001px) 45vw, 100vw"}
              className={`block h-auto w-auto max-w-full border border-line ${
                several
                  ? "max-h-[max(220px,32svh)]"
                  : "max-h-[max(260px,64svh)]"
              }`}
            />
          </a>
          <figcaption className="mt-2 font-mono text-[11px] leading-[1.7] text-muted [word-break:keep-all]">
            {shot.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/**
 * A detail page's write-up, one full-screen page per block: text on the left,
 * screenshots on the right. Below 1001px the two stack.
 */
export function ProjectStory({ story }: { story: Story }) {
  return story.map((block) => (
    <section
      key={block.id}
      id={block.id}
      aria-labelledby={`${block.id}-title`}
      data-page=""
      className="col-span-full flex min-h-[calc(100svh-var(--header-h))] flex-col border-t border-line py-[clamp(24px,5vh,56px)]"
    >
      <div className="grid flex-1 grid-cols-12 content-center gap-x-8 gap-y-8">
        <div
          className={`col-span-full [word-break:keep-all] ${
            block.shots
              ? "min-[1001px]:col-[1/7]"
              : "min-[1001px]:col-[3/11]"
          }`}
        >
          <h2
            id={`${block.id}-title`}
            className="m-0 mb-6 font-display text-[clamp(28px,3.6vw,48px)] font-bold leading-[1.2] tracking-[-0.04em]"
          >
            {block.title}
          </h2>

          {block.paragraphs?.map((text) => (
            <p key={text} className="m-0 max-w-[62ch] text-[15px] leading-[1.8] [&+p]:mt-4">
              {text}
            </p>
          ))}

          {block.items && (
            <dl
              className={`m-0 border-t border-line ${block.paragraphs ? "mt-6" : ""}`}
            >
              {block.items.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-x-5 gap-y-1 border-b border-line py-3 min-[601px]:grid-cols-[84px_1fr]"
                >
                  <dt className="font-mono text-[12px] leading-[1.8] text-muted">
                    {item.label}
                  </dt>
                  <dd className="m-0 text-[14px] leading-[1.7]">
                    {item.secret ? (
                      <span className="pain" tabIndex={0}>
                        {item.text}
                      </span>
                    ) : (
                      item.text
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {block.shots && (
          <div className="col-span-full min-[1001px]:col-[7/13]">
            <Screenshots shots={block.shots} />
          </div>
        )}
      </div>

      <a href="#overview" className="navlink mt-6 self-end">
        ↑ 목차
      </a>
    </section>
  ));
}
