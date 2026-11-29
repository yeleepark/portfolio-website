import { navLinks, site } from "@/content/site";
import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-(--header-h) items-center justify-between border-b border-line bg-bg pb-4 pt-5 transition-colors duration-[0.4s]">
      <Link href="/" className="font-mono text-xs text-muted no-underline">
        {site.mark}
      </Link>

      <nav
        aria-label="주요 메뉴"
        className="flex items-center gap-[clamp(18px,2.4vw,34px)]"
      >
        {navLinks.length > 0 && (
          <ul className="m-0 hidden list-none items-center gap-[clamp(18px,2.4vw,34px)] p-0 min-[761px]:flex">
            {navLinks.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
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
