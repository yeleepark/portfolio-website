import type { Metadata } from "next";
import { SideProjects } from "@/components/SideProjects";

export const metadata: Metadata = { title: "Side Project" };

export default function SideProjectPage() {
  return <SideProjects />;
}
