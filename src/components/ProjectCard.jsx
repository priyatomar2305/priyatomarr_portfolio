import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <Link to={`/projects/${project.slug}`} className="project-image-link" aria-label={`View ${project.title} details`}>
        <img src={project.image} alt={`${project.title} illustrative project cover`} loading="lazy" decoding="async" />
        <span className="image-arrow"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="project-card-body">
        <div>
          <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
          <p className="project-subtitle">{project.subtitle}</p>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="tag-list">
          {project.stack.slice(0, 4).map((item) => <span className="tag" key={item}>{item}</span>)}
        </div>
        <div className="project-actions">
          <a href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> Code</a>
          <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Live demo</a>
        </div>
      </div>
    </article>
  );
}
