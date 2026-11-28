"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

/**
 * "© YEAR Name". The year follows the visitor's clock, so it is set after
 * mount; the prerendered HTML carries the configured year as a fallback.
 */
export function Copyright() {
  const [year, setYear] = useState<number>(site.year);

  useEffect(() => {
    const id = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <small className="text-[11px] tabular-nums">
      © {year} {site.name}
    </small>
  );
}
