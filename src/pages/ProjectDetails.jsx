import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import NotFound from "./NotFound";
import SectionTitle from "../components/SectionTitle";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFound />;
  return (
    <div className="page container detail-page">
      <Link to="/projects" className="back-link"><ArrowLeft size={16} /> All projects</Link>
      <SectionTitle eyebrow="Project details" title={project.title} description={project.subtitle} />
      <img className="detail-cover" src={project.image} alt={`${project.title} illustrative cover`} />
      <div className="detail-grid">
        <div className="detail-content">
          <section><h2>Overview</h2><p>{project.overview}</p></section>
          <section><h2>Problem addressed</h2><p>{project.problem}</p></section>
          <section><h2>Key features</h2><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
          <section><h2>My contribution</h2><p>{project.contribution}</p></section>
        </div>
        <aside className="detail-sidebar">
          <h3>Technology stack</h3>
          <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
          <div className="detail-links">
            <a href={project.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub repository <ArrowUpRight size={15} /></a>
            <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo <ArrowUpRight size={15} /></a>
          </div>
        </aside>
      </div>
      <p className="visual-note">Project cover artwork is illustrative; visit the live demo to view the application.</p>
    </div>
  );
}
