"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { careerYear } from "@/lib/experience";

/**
 * "N년차", counted the same way as on the home page. It depends on today's date,
 * so it is filled in after mount instead of being baked into the prerendered HTML.
 */
export function CareerYear() {
  const start = site.facts.careerStart;
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    if (!start) return;
    const id = requestAnimationFrame(() => setYear(careerYear(start)));
    return () => cancelAnimationFrame(id);
  }, [start]);

  if (!start) return "N년차";

  return <span className={year ? "opacity-100" : "opacity-0"}>{year ?? "N"}년차</span>;
}
