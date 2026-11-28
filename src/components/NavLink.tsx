"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** A header link that keeps its underline on the page you are on. */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  return (
    <Link
      className="navlink"
      href={href}
      aria-current={pathname === href ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
