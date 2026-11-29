"use client";

import { useEffect, useState } from "react";
import { formatTenure, toMonth } from "@/lib/experience";

/**
 * How long a job lasted. An ongoing one is counted up to today, so it is filled
 * in after mount instead of being baked into the prerendered HTML.
 */
export function Tenure({ start, end }: { start: string; end: string | null }) {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    if (end) return;
    const id = requestAnimationFrame(() => setToday(toMonth(new Date())));
    return () => cancelAnimationFrame(id);
  }, [end]);

  const until = end ?? today;

  return (
    <span className={until ? "opacity-100" : "opacity-0"}>
      {until ? formatTenure(start, until) : "N개월"}
    </span>
  );
}
