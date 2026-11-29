/**
 * aria-current for a menu link: "page" on the page itself, "true" on one of its
 * detail pages.
 */
export function currentState(pathname: string, href: string) {
  if (pathname === href) return "page" as const;
  return pathname.startsWith(`${href}/`) ? ("true" as const) : undefined;
}
