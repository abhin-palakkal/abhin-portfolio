import SectionHeading from '../components/SectionHeading.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects I've worked on."
        description="A selection of personal projects where I have explored ideas and put my development skills into practice."
      />
      <div className="projects-grid">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
