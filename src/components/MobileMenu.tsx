"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { navLinks, site } from "@/content/site";

const MotionLink = motion.create(Link);
const ease = [0.2, 0.7, 0.2, 1] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const openRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const trigger = openRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={openRef}
        type="button"
        className="navlink min-[761px]:hidden"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        Menu
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="메뉴"
            className="fixed inset-0 z-30 flex flex-col bg-bg px-(--gut) pt-5"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="flex items-center justify-between border-b border-line pb-4">
              <span className="font-mono text-xs text-muted">{site.mark}</span>
              <button
                ref={closeRef}
                type="button"
                className="navlink"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>

            <ul className="m-auto mx-0 w-full list-none p-0">
              {navLinks.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-line">
                  <MotionLink
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="block py-[18px] font-display text-[clamp(32px,10vw,48px)] font-bold tracking-[-0.04em] no-underline"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.05 * i }}
                  >
                    {item.label}
                  </MotionLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
