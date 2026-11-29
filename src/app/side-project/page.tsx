import type { Metadata } from "next";
import { SideProjects } from "@/components/SideProjects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Side Project",
  ...pageMetadata("/side-project"),
};

export default function SideProjectPage() {
  return <SideProjects />;
}
