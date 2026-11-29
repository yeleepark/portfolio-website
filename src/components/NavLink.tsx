"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { currentState } from "@/lib/nav";

/** A header link that keeps its underline in the section you are in. */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  return (
    <Link
      className="navlink"
      href={href}
      aria-current={currentState(pathname, href)}
    >
      {children}
    </Link>
  );
}
