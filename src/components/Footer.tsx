import { Copyright } from "./Copyright";

export function Footer() {
  return (
    <footer className="flex items-baseline justify-between gap-4 border-t border-line pb-[18px] pt-3.5 font-mono text-[11px] text-muted">
      <Copyright />
    </footer>
  );
}
