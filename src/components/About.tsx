import { entryId, profileLinks, site, type TimelineEntry } from "@/content/site";
import { CareerYear } from "./CareerYear";
import { Reveal } from "./Reveal";
import { Timeline } from "./Timeline";
import { TimelineStrip } from "./TimelineStrip";

type Events = NonNullable<TimelineEntry["events"]>;

const JOB: Events = { start: "입사", end: "퇴사" };
const SCHOOL: Events = { start: "입학", end: "졸업" };

/**
 * A pin for the start of every entry and one for its end. A job that has not
 * ended gets a "현재" pin instead, sorted after every month.
 */
const toPins = (entries: readonly TimelineEntry[], events: Events, filled: boolean) =>
  entries.flatMap((entry) =>
    (["end", "start"] as const).flatMap((edge) => {
      const ongoing = edge === "end" && entry.end === null;
      const month = ongoing ? "9999-12" : entry[edge]!;
      return {
        key: `${entryId(entry)}-${edge}`,
        id: entryId(entry),
        month,
        edge,
        name: entry.name,
        event: ongoing ? "재직 중" : (entry.events ?? events)[edge],
        ongoing,
        filled,
      };
    }),
  );

/** Oldest first; in a month with both, the old end comes before the new start. */
const pins = [
  ...toPins(site.experience, JOB, true),
  ...toPins(site.otherExperience, JOB, false),
  ...toPins(site.education, SCHOOL, false),
].sort((a, b) => a.month.localeCompare(b.month) || a.edge.localeCompare(b.edge));

/**
 * The About page, in the order a recruiter reads it: who (heading, introduction,
 * profile links), when (the horizontal timeline), then where (development jobs,
 * other jobs, education). The introduction and the timeline start on the same
 * column as the timeline entries.
 */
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
        <Reveal className="col-span-full">
          <h1
            id="about-title"
            className="m-0 font-display text-[clamp(32px,5vw,68px)] font-bold leading-[1.18] tracking-[-0.04em] text-balance [word-break:keep-all]"
          >
            <span className="make">{heading.mark}</span> {heading.rest}
          </h1>
        </Reveal>

        <Reveal
          delay={0.12}
          className="col-span-full flex max-w-[60ch] flex-col gap-5 text-[16px] min-[1001px]:col-[3/11]"
        >
          <p className="m-0 leading-[1.8] [word-break:keep-all]">
            안녕하세요, <CareerYear /> 프론트엔드 개발자 {site.nameKo}입니다.
          </p>
          {paragraphs.map((text) => (
            <p key={text} className="m-0 leading-[1.8] [word-break:keep-all]">
              {text}
            </p>
          ))}
          <ul className="m-0 mt-2 flex list-none gap-6 p-0">
            {profileLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="navlink"
                >
                  {label} ↗
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.24} className="col-span-full min-w-0 min-[1001px]:col-[3/13]">
          <TimelineStrip
            pins={pins}
            since={site.facts.careerStart?.slice(0, 7) ?? ""}
          />
        </Reveal>
      </div>

      <Timeline
        title="Experience"
        note={<CareerYear />}
        entries={site.experience}
        showTenure
        more={{ href: "/experience", label: "상세 이력 보기" }}
      />
      <Timeline title="Other Experience" entries={site.otherExperience} showTenure />
      <Timeline title="Education" entries={site.education} />
    </main>
  );
}
