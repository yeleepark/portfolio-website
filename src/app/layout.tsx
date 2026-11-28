import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "박서윤 포트폴리오",
  description:
    "Frontend Developer Seoyoon Park. 불편함을 발견하면, 일단 만듭니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
