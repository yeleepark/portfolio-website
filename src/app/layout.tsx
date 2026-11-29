import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource/ibm-plex-sans-kr/400.css";
import "@fontsource/ibm-plex-sans-kr/500.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import { OPEN_GRAPH, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/seo";

/** Development and Vercel preview builds are not real visits. */
const isProduction =
  process.env.NODE_ENV === "production" &&
  (process.env.VERCEL_ENV ?? "production") === "production";

/**
 * GA4 measurement ID. It is public (it ships in the page source), so it lives
 * here as the default for production. NEXT_PUBLIC_GA_ID overrides it anywhere,
 * and an empty value turns Google Analytics off.
 */
const GA_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? (isProduction ? "G-B8X59N780X" : "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s — ${site.mark}` },
  description: SITE_DESCRIPTION,
  authors: [{ name: site.nameKo, url: SITE_URL }],
  robots: { googleBot: { "max-image-preview": "large" } },
  openGraph: OPEN_GRAPH,
  twitter: { card: "summary_large_image" },
  // Proves ownership to Google Search Console; removing it unverifies the site.
  verification: { google: "hseXJhpxfr29PlmyWzF6WrbJvyC-awWMlnunWo-pLtQ" },
};

// Runs before first paint so a saved theme never flashes the other one.
const themeInit = `try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior lets Next.js switch the smooth scrolling in
    // globals.css off while it changes routes.
    <html lang="ko" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <div className="mx-auto flex min-h-svh max-w-[1400px] flex-col px-(--gut)">
          <Header />
          {children}
          <Footer />
        </div>
        <Analytics />
        <SpeedInsights />
        {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
      </body>
    </html>
  );
}
