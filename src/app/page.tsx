import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Results } from "@/components/Results";
import { Skills } from "@/components/Skills";
import { StarField } from "@/components/StarField";

export default function Home() {
  return (
    <>
      <Loader />
      <StarField />
      <div id="site">
        <Nav />
        <div className="wrap">
          <Hero />
          <main>
            <Results />
            <Experience />
            <Projects />
            <Skills />
          </main>
          <Contact />
        </div>
      </div>
    </>
  );
}
