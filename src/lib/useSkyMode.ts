import { useSyncExternalStore } from "react";

/** night: stars over the dark theme. day: paper planes over the light one. */
export type SkyMode = "night" | "day";

const DARK = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(DARK);
  query.addEventListener("change", onChange);
  // The toggle in the header switches themes by setting data-theme.
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => {
    query.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

function snapshot(): SkyMode {
  const theme = document.documentElement.getAttribute("data-theme");
  if (theme === "dark") return "night";
  if (theme === "light") return "day";
  return window.matchMedia(DARK).matches ? "night" : "day";
}

/** The theme the page is showing now, following the header toggle. */
export function useSkyMode(): SkyMode {
  return useSyncExternalStore(subscribe, snapshot, () => "night");
}
