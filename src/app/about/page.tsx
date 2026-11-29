import type { Metadata } from "next";
import { About } from "@/components/About";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  ...pageMetadata("/about"),
};

export default function AboutPage() {
  return <About />;
}
