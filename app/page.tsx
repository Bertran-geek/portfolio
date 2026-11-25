import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";

export default function HomePage() {
  return (
    <main id="main-content">
      <div id="hero"><Hero /></div>
      <About />
      <Skills />
      <Journey />
      <Projects />
      <Contact />
    </main>
  );
}
