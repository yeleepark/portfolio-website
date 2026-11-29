import type { Metadata } from "next";
import { Experience } from "@/components/Experience";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Experience",
  ...pageMetadata("/experience"),
};

export default function ExperiencePage() {
  return <Experience />;
}
