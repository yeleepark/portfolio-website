import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  ...pageMetadata("/contact"),
};

export default function ContactPage() {
  return <Contact />;
}
