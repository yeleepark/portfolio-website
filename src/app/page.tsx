import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SideProjects } from "@/components/SideProjects";

export default function Home() {
  return (
    <div className="mx-auto max-w-[1400px] px-(--gut)">
      <div className="flex min-h-svh snap-start flex-col">
        <Header />
        <Hero />
      </div>
      <div className="flex min-h-svh snap-start flex-col">
        <SideProjects />
        <Footer />
      </div>
    </div>
  );
}
