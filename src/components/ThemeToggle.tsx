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
      className="switch"
      onClick={toggle}
    >
      <span className="switch-label">Light</span>
      <span className="switch-track" aria-hidden="true">
        <span className="switch-knob" />
      </span>
      <span className="switch-label">Dark</span>
    </button>
  );
}
