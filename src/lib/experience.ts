/**
 * Career length as "N년 N개월 N일차". The first working day counts as day 1,
 * so someone who starts today reads "0년 0개월 1일차".
 */
export function formatExperience(start: string, now: Date = new Date()): string {
  const first = new Date(`${start}T00:00:00`);

  let months =
    (now.getFullYear() - first.getFullYear()) * 12 +
    (now.getMonth() - first.getMonth());
  let anchor = new Date(first.getFullYear(), first.getMonth() + months, first.getDate());

  if (anchor > now) {
    months -= 1;
    anchor = new Date(first.getFullYear(), first.getMonth() + months, first.getDate());
  }

  const days = Math.floor((now.getTime() - anchor.getTime()) / 86_400_000) + 1;
  return `${Math.floor(months / 12)}년 ${months % 12}개월 ${days}일차`;
}
