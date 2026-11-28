"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "portfolio-theme";

function currentTheme(): "light" | "dark" {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Light/dark switch. The knob position is drawn in CSS from the resolved
 * theme (see .switch in globals.css), so nothing mismatches during hydration;
 * only aria-checked is state, filled in after mount.
 */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setDark(currentTheme() === "dark"));
    return () => cancelAnimationFrame(id);
  }, []);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    setDark(next === "dark");
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage can be unavailable; the choice just will not persist */
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="다크 모드"
      title="라이트 / 다크"
      className="switch"
      onClick={toggle}
    >
      <span className="switch-track" aria-hidden="true">
        <span className="switch-knob" />
        <svg className="switch-icon switch-icon--sun" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square">
          <circle cx="8" cy="8" r="2.6" />
          <path d="M8 1.6v1.6M8 12.8v1.6M1.6 8h1.6M12.8 8h1.6M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M3.5 12.5l1.1-1.1M11.4 4.6l1.1-1.1" />
        </svg>
        <svg className="switch-icon switch-icon--moon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="miter">
          <path d="M13 9.6A5.4 5.4 0 0 1 6.4 3a5.4 5.4 0 1 0 6.6 6.6Z" />
        </svg>
      </span>
    </button>
  );
}
