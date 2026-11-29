"use client";

import { useEffect, useState } from "react";
import { locationLabel, site, stackLabel } from "@/content/site";
import { formatExperience } from "@/lib/experience";

const PLACEHOLDER = "N년 N개월 N일차 (N년차)";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[72px_1fr] items-baseline gap-2.5 border-b border-line py-[9px]">
      <dt className="font-mono text-[10px] text-muted">{label}</dt>
      <dd className="m-0 whitespace-nowrap text-[12.5px] leading-normal tabular-nums">{children}</dd>
    </div>
  );
}

export function Facts() {
  const start = site.facts.careerStart;
  // The counter depends on today's date, so it is filled in after mount
  // instead of being baked into the prerendered HTML. Until then the hidden
  // text is the start date, so crawlers that skip JS still read a real fact.
  const [experience, setExperience] = useState<string | null>(null);

  useEffect(() => {
    if (!start) return;
    const id = requestAnimationFrame(() => setExperience(formatExperience(start)));
    return () => cancelAnimationFrame(id);
  }, [start]);

  return (
    <dl className="m-0 w-full max-w-[360px] border-t border-line min-[1001px]:w-[clamp(264px,24vw,300px)]">
      <Row label="Based in">{locationLabel}</Row>
      <Row label="Experience">
        {start ? (
          <span className={experience ? "opacity-100" : "opacity-0"}>
            {experience ?? `${start}부터`}
          </span>
        ) : (
          PLACEHOLDER
        )}
      </Row>
      <Row label="Stack">{stackLabel}</Row>
    </dl>
  );
}
