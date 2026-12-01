import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Code2, BriefcaseBusiness, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";
import { ButtonLink } from "../components/ButtonLink";
import GithubStats from "../components/GithubStats";
const rise = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Home() {
  return (
    <div>
      <section className="hero container">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="show"
          variants={rise}
        >
          <span className="hello-pill">Hello, I'm Priya</span>
          <p className="hero-kicker">Developer portfolio</p>
          <h1>Priya Tomar</h1>
          <h2>
            Aspiring <span>MERN</span> Stack Developer
          </h2>
          <p className="hero-description">
            I build thoughtful digital experiences with code. I'm passionate
            about creating practical, responsive and user-friendly web
            applications.
          </p>
          <div className="hero-actions">
            <ButtonLink to="/projects">Explore projects</ButtonLink>
            <ButtonLink to="/resume.pdf" variant="outline" download>
              Download resume
            </ButtonLink>
          </div>
          <div className="hero-socials">
            <a
              href="https://www.linkedin.com/in/priya-tomar-51450622b/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
            <a
              href="https://github.com/priyatomar2305"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>
            <a href="mailto:tomarpriya2305@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </motion.div>
        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="photo-shape" />
          <img
            className="hero-photo"
            src="/images/priya-profile.webp"
            alt="Portrait of Priya Tomar"
            fetchPriority="high"
          />
          <span className="photo-note">
            Turning ideas
            <br />
            into reality
          </span>
        </motion.div>
      </section>

      <section className="container quick-facts">
        <div className="fact-block">
          <span className="fact-icon">
            <GraduationCap />
          </span>
          <div>
            <h3>Education</h3>
            <p>
              <strong>
                B.Tech – Artificial Intelligence &amp; Data Science
              </strong>
              <br />
              Shriram Institute of Information Technology
              <br />
              2021–2025 · CGPA: 7.76
            </p>
            <p>
              <strong>Class 12th</strong>
              <br />
              Bright Career Academy, Ambah, Morena, MP
              <br />
              MP Board · 2021 · 85%
            </p>
          </div>
        </div>
        <div className="fact-block">
          <span className="fact-icon">
            <BriefcaseBusiness />
          </span>
          <div>
            <h3>Experience</h3>
            <p>
              <strong>Software Developer Intern</strong>
              <br />
              WebSeeder Technologies Pvt. Ltd.
              <br />
              September 2026 – Present
            </p>
            <p>
              Frontend development, responsive UI implementation, API
              integration and debugging.
            </p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-intro-row">
          <SectionTitle
            eyebrow="Selected work"
            title="Featured projects"
            description="A selection of projects that reflect my development experience and problem-solving approach."
          />
          <Link className="text-link view-all" to="/projects">
            View all projects <ArrowRight size={16} />
          </Link>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="section container home-bottom">
        <div>
          <SectionTitle
            eyebrow="Technologies"
            title="Skills I work with"
            description="Tools and technologies from my development toolkit."
          />
          <div className="skill-pills">
            {skillGroups
              .flatMap((group) => group.skills)
              .map((skill) => (
                <span className="tag" key={skill}>
                  {skill}
                </span>
              ))}
          </div>
          <Link className="text-link" to="/skills">
            Explore skills <ArrowRight size={16} />
          </Link>
        </div>
        <div className="about-preview">
          <SectionTitle
            eyebrow="A little about me"
            title="Learning by building"
          />
          <p>
            I'm a MERN Stack Developer with hands-on experience building
            full-stack web applications and responsive user interfaces. I enjoy
            solving practical problems through clean and efficient code.
          </p>
          <Link className="text-link" to="/about">
            More about me <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="container">
        <GithubStats />
      </section>
      <section className="container contact-strip">
        <div>
          <span className="eyebrow">Have a project in mind?</span>
          <h2>Let's work together.</h2>
          <p>Feel free to reach out to discuss opportunities or collaborate.</p>
        </div>
        <ButtonLink to="/contact">Get in touch</ButtonLink>
      </section>
    </div>
  );
}
