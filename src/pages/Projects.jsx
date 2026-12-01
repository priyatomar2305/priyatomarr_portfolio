import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";
export default function Projects() {
  return (
    <div className="page container">
      <SectionTitle eyebrow="Portfolio" title="Projects" description="Selected applications and practical development work." />
      <div className="project-grid project-grid-page">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </div>
  );
}
