/** The date that is `months` months after `from`, clamped to the month's last day. */
function addMonths(from: Date, months: number): Date {
  const lastDay = new Date(from.getFullYear(), from.getMonth() + months + 1, 0).getDate();
  return new Date(
    from.getFullYear(),
    from.getMonth() + months,
    Math.min(from.getDate(), lastDay),
  );
}

/** Completed months from the first working day to `now`. */
function monthsSince(first: Date, now: Date): number {
  const months =
    (now.getFullYear() - first.getFullYear()) * 12 +
    (now.getMonth() - first.getMonth());
  return addMonths(first, months) > now ? months - 1 : months;
}

/** The N in "N년차": the working year in progress (completed years + 1). */
export function careerYear(start: string, now: Date = new Date()): number {
  return Math.floor(monthsSince(new Date(`${start}T00:00:00`), now) / 12) + 1;
}

/**
 * Career length as "N년 N개월 N일차 (N년차)". N년차 is the working year in progress
 * (completed years + 1), so the first year reads "1년차". The first working day counts as day 1,
 * so someone who starts today reads "0년 0개월 1일차". A start on the 31st
 * rolls over on the last day of shorter months instead of skipping ahead.
 */
export function formatExperience(start: string, now: Date = new Date()): string {
  const first = new Date(`${start}T00:00:00`);
  const months = monthsSince(first, now);
  const anchor = addMonths(first, months);
  const days = Math.floor((now.getTime() - anchor.getTime()) / 86_400_000) + 1;
  const years = Math.floor(months / 12);
  return `${years}년 ${months % 12}개월 ${days}일차 (${careerYear(start, now)}년차)`;
}

/**
 * Time at one job as "N년 N개월", from the "YYYY-MM" months it started and ended
 * (the difference between the two, so 2017-12 to 2019-12 is "2년").
 */
export function formatTenure(start: string, end: string): string {
  const [startYear, startMonth] = start.split("-").map(Number);
  const [endYear, endMonth] = end.split("-").map(Number);
  const months = (endYear - startYear) * 12 + (endMonth - startMonth);
  if (months < 1) return "1개월 미만";

  return [
    months >= 12 && `${Math.floor(months / 12)}년`,
    months % 12 > 0 && `${months % 12}개월`,
  ]
    .filter(Boolean)
    .join(" ");
}

/** A date as "YYYY-MM" in local time. */
export function toMonth(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}
