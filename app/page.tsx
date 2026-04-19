import { Hero } from "@/components/main/hero";
import { About } from "@/components/main/about";
import { Skills } from "@/components/main/skills";
import { Encryption } from "@/components/main/encryption";
import { Projects } from "@/components/main/projects";
import { Contact } from "@/components/main/contact";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <About />
        <Skills />
        <Encryption />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}