import { ArrowUpRight, Github } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <a className="project-image-link" href={project.liveUrl || project.githubUrl || '#projects'} aria-label={`${project.name} preview`} onClick={e => { if (!project.liveUrl && !project.githubUrl) e.preventDefault(); }}>
        <img className="project-image" src={project.image} alt={project.imageAlt} loading="lazy" />
      </a>
      <div className="project-content">
        <div className="project-title-row"><h3>{project.name}</h3><span className="project-index">/{project.id === 'fruit-cart' ? '01' : project.id === 'ink-bubble-cats' ? '02' : project.id === 'gym-tracking' ? '03' : '04'}</span></div>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Technology stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="project-actions">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} /></a>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={14} /> GitHub <ArrowUpRight size={14} /></a>}
          {!project.liveUrl && !project.githubUrl && <span className="project-private">Links coming soon</span>}
        </div>
      </div>
    </article>
  );
}