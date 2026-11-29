import { cacheLife } from "next/cache";
import { formatTenure, toMonth } from "@/lib/experience";

/**
 * How long a job lasted. An ongoing one is counted up to today on the server and
 * refreshed daily.
 */
export async function Tenure({ start, end }: { start: string; end: string | null }) {
  "use cache";
  cacheLife("days");

  return <>{formatTenure(start, end ?? toMonth(new Date()))}</>;
}
