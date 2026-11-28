import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-svh max-w-[1400px] snap-start flex-col px-(--gut)">
      <Header />
      <Hero />
    </div>
  );
}
