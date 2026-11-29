import type { CSSProperties, ReactNode } from "react";

type Tag = "div" | "p" | "span";

/**
 * Fades an element up into place on load, or as it scrolls into view where the
 * browser supports that. It is CSS only (.reveal in globals.css), so the content
 * does not wait for any script, and it is skipped when reduced motion is on.
 */
export function Reveal({
  as: Component = "div",
  delay = 0,
  inView = false,
  className = "",
  children,
}: {
  as?: Tag;
  delay?: number;
  /** For content further down the page: animate when scrolled into view. */
  inView?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Component
      className={`reveal ${inView ? "reveal--scroll" : ""} ${className}`}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </Component>
  );
}
