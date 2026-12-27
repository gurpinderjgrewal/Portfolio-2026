import { projects, type Accent } from "@/content/portfolio";
import { accentStyle } from "@/lib/accent";
import { ProjectArt } from "./ProjectArt";

const GLOW: Record<Accent, string> = {
  lav: "#a585f880",
  lime: "#b9ff8f80",
  sky: "#8fb5fb80",
  sun: "#f7bd8680",
  pink: "#f08be480",
};

export function Projects() {
  return (
    <section id="projects">
      <h2 className="g" style={accentStyle("sky")}>
        Projects
      </h2>
      <div className="pro">
        {projects.map((project) => (
          <article key={project.name} style={accentStyle(project.accent, { "--gl": GLOW[project.accent] })}>
            <ProjectArt name={project.art} />
            <h3>{project.name}</h3>
            <p>{project.text}</p>
            <p className="st">{project.stack}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
