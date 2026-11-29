/**
 * Pencil icon for pages that are still being written. Icon only; the label is
 * for assistive tech and the hover tooltip.
 */
export function DraftMark() {
  return (
    <span
      role="img"
      aria-label="작성 중"
      title="작성 중"
      className="inline-flex size-6 items-center justify-center border border-line text-muted"
    >
      <svg
        viewBox="0 0 16 16"
        width="13"
        height="13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <path d="M2.5 13.5l.6-3L10.8 2.8l2.4 2.4-7.7 7.7-3 .6z" />
        <path d="M9.4 4.2l2.4 2.4" />
      </svg>
    </span>
  );
}
