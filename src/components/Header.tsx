import { navLinks, site } from "@/content/site";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line pb-4 pt-5">
      <span className="font-mono text-xs text-muted">{site.mark}</span>

      <nav
        aria-label="주요 메뉴"
        className="flex items-center gap-[clamp(18px,2.4vw,34px)]"
      >
        {navLinks.length > 0 && (
          <ul className="m-0 hidden list-none items-center gap-[clamp(18px,2.4vw,34px)] p-0 min-[761px]:flex">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a className="navlink" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li aria-hidden="true" className="h-3 w-px bg-line" />
          </ul>
        )}
        <ThemeToggle />
        {navLinks.length > 0 && <MobileMenu />}
      </nav>
    </header>
  );
}
