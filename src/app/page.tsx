import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { site } from "@/content/site";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-svh max-w-[1400px] snap-start flex-col px-(--gut)">
      <Header />
      <Hero />
      <footer className="border-t border-line pb-[18px] pt-3.5 font-mono text-[11px] text-muted">
        {site.next}
      </footer>
    </div>
  );
}
