import SectionTitle from "../components/SectionTitle";
import { GraduationCap, BriefcaseBusiness, BookOpen } from "lucide-react";

export default function About() {
  return (
    <div className="page container">
      <SectionTitle eyebrow="About" title="A little about me" description="My education, experience and journey in web development." />
      <div className="about-layout">
        <div className="about-main">
          <h2>Building practical web experiences.</h2>
          <p>I'm Priya Tomar, a MERN Stack Developer with hands-on experience building full-stack web applications and responsive user interfaces. My work includes frontend development, REST API integration, authentication and application data management.</p>
          <p>During my internship at WebSeeder Technologies Pvt. Ltd., I have worked on website development and responsive UI implementation for GrowthBharat, developed website pages and frontend components for Sywa Consultancy, and worked on API integration, debugging and UI improvements.</p>
          <p>I continue to strengthen my development skills by working with JavaScript, React.js, Node.js, Express.js and MongoDB.</p>
        </div>
        <aside className="about-aside">
          <img src="/images/priya-profile.webp" alt="Priya Tomar" loading="lazy" />
          <p className="aside-caption">MERN Stack Developer</p>
        </aside>
      </div>
      <div className="timeline">
        <article className="timeline-item">
          <span className="timeline-icon"><GraduationCap /></span>
          <div><p className="eyebrow">2021 – 2025</p><h3>B.Tech – Artificial Intelligence &amp; Data Science</h3><p>Shriram Institute of Information Technology</p><p>CGPA: 7.76</p></div>
        </article>
        <article className="timeline-item">
          <span className="timeline-icon"><BookOpen /></span>
          <div><p className="eyebrow">2021</p><h3>Class 12th – MP Board</h3><p>Bright Career Academy, Ambah, Morena, Madhya Pradesh</p><p>85%</p></div>
        </article>
        <article className="timeline-item">
          <span className="timeline-icon"><BriefcaseBusiness /></span>
          <div><p className="eyebrow">September 2026 – Present</p><h3>Software Developer Intern</h3><p>WebSeeder Technologies Pvt. Ltd.</p><p>Frontend development and API integration for client websites, including GrowthBharat and Sywa Consultancy.</p></div>
        </article>
      </div>
    </div>
  );
}
