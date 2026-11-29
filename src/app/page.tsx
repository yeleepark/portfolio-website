import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { homeJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Hero />
    </>
  );
}
