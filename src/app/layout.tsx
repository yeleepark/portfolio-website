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

/**
 * GA4 measurement ID. It is public (it ships in the page source), so it lives
 * here as the default; NEXT_PUBLIC_GA_ID overrides it, and an empty value
 * turns Google Analytics off.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-B8X59N780X";

export const metadata: Metadata = {
  title: { default: "박서윤 포트폴리오", template: "%s — 박서윤 포트폴리오" },
  description:
    "Frontend Developer Seoyoon Park. 불편함을 발견하면, 일단 만듭니다.",
};

// Runs before first paint so a saved theme never flashes the other one.
const themeInit = `try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning>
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
