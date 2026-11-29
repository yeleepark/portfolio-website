import { NextResponse, type NextRequest } from "next/server";
import { jobSlugs, projectSlugs } from "@/content/slugs";

const sections: Record<string, readonly string[]> = {
  experience: jobSlugs,
  "side-project": projectSlugs,
};

/**
 * Unknown detail pages get a real 404. The page's own notFound() runs after the
 * response has started under Cache Components, which leaves the status at 200,
 * so the address is checked here and sent to a path no route matches. The status
 * is set as well: on Vercel a rewrite to "/404" serves that file with a 200.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (sections[section]?.includes(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/page-not-found", request.url), {
    status: 404,
  });
}

export const config = {
  matcher: ["/experience/:slug", "/side-project/:slug"],
};
