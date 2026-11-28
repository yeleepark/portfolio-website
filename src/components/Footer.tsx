import { site } from "@/content/site";
import { Copyright } from "./Copyright";

const footerLinks = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
].filter((l): l is { label: string; href: string } => Boolean(l.href));

export function Footer() {
  return (
    <footer className="flex items-baseline justify-between gap-4 border-t border-line pb-[18px] pt-3.5 font-mono text-[11px] text-muted">
      <Copyright />
      <ul className="m-0 flex list-none gap-5 p-0">
        {footerLinks.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="navlink hover:text-ink"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
