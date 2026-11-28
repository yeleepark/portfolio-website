"use client";

const STORAGE_KEY = "portfolio-theme";

function currentTheme(): "light" | "dark" {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Flips between light and dark. The visible label is chosen in CSS from the
 * resolved theme (see .theme-label in globals.css), so there is no state to
 * keep in sync and nothing to mismatch during hydration.
 */
export function ThemeToggle() {
  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage can be unavailable; the choice just will not persist */
    }
  }

  return (
    <button type="button" className="navlink" onClick={toggle} aria-label="테마 전환">
      <span className="theme-label theme-label--to-dark">Dark</span>
      <span className="theme-label theme-label--to-light">Light</span>
    </button>
  );
}
