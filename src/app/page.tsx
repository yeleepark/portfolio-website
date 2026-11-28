import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { site } from "@/content/site";

const footerLinks = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
].filter((l): l is { label: string; href: string } => Boolean(l.href));

export default function Home() {
  return (
    <div className="mx-auto flex min-h-svh max-w-[1400px] snap-start flex-col px-(--gut)">
      <Header />
      <Hero />
      <footer className="flex items-baseline justify-between gap-4 border-t border-line pb-[18px] pt-3.5 font-mono text-[11px] text-muted">
        <small className="text-[11px]">
          © {new Date().getFullYear()} {site.name}
        </small>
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
    </div>
  );
}
