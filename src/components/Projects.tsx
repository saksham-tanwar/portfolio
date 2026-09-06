import { useState } from "react";
import { projects, type Project } from "../data/portfolio";
import ProjectModal from "./ProjectModal";
import ProjectRow from "./ProjectRow";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:px-12 lg:px-16">
      <SectionHeading
        index="03"
        title="Selected Projects"
        description="Self-directed builds spanning applied GenAI pipelines and full-stack products. Select a row for the full case study."
      />

      <div>
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.06}>
            <ProjectRow project={project} index={i + 1} onOpen={() => setActive(project)} />
          </Reveal>
        ))}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
