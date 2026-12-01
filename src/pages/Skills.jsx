import { skillGroups } from "../data/skills";
import SectionTitle from "../components/SectionTitle";
import { Code2, Server, Database, Wrench } from "lucide-react";
const icons = [Code2, Server, Database, Wrench];
export default function Skills() {
  return (
    <div className="page container">
      <SectionTitle eyebrow="Toolkit" title="Technical skills" description="Technologies and tools listed in my resume." />
      <div className="skill-group-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[index];
          return <article className="skill-group" key={group.title}>
            <span className="skill-group-icon"><Icon /></span>
            <h2>{group.title}</h2>
            <div className="tag-list">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
          </article>;
        })}
      </div>
    </div>
  );
}
