"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Tag = "div" | "p" | "span";

/** Fades an element up into place on load (or when scrolled into view). Skipped when reduced motion is on. */
export function Reveal({
  as = "div",
  delay = 0,
  inView = false,
  className,
  children,
}: {
  as?: Tag;
  delay?: number;
  /** Animate when scrolled into view instead of on load. */
  inView?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      {...(inView
        ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 } }
        : { animate: { opacity: 1, y: 0 } })}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Component>
  );
}
