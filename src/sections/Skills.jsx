import SectionHeading from '../components/SectionHeading.jsx';
import { skillGroups } from '../data/skills.js';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHeading
        eyebrow="My toolkit"
        title="Technologies I work with."
        description="The tools and technologies I use to design, build, and maintain web applications."
      />

      <div className="skills-grid">
        {skillGroups.map(group => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>

            <ul>
              {group.skills.map(skill => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
