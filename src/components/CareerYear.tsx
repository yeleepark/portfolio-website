import { cacheLife } from "next/cache";
import { site } from "@/content/site";
import { careerYear } from "@/lib/experience";

/**
 * "N년차", counted the same way as on the home page. It is worked out on the
 * server and refreshed daily, so the number is already in the HTML.
 */
export async function CareerYear() {
  "use cache";
  cacheLife("days");

  const start = site.facts.careerStart;
  return <>{start ? careerYear(start) : "N"}년차</>;
}
