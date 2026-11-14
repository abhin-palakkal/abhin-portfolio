import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo.js';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="hero-label">
          <span className="status-dot" /> FULL STACK DEVELOPER
        </div>
        <h1>
          Hi, I'm <span>Abhin.</span>
        </h1>
        <p className="hero-intro">
          I'm a developer who enjoys building clean, functional, and
          user-friendly web applications using React.js and the MERN stack.
        </p>
        <div className="hero-meta">
          <span>
            <MapPin size={15} /> Based in {personalInfo.location}
          </span>
          <span className="availability">
            <i />
            {personalInfo.availability}
          </span>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View projects <ArrowDown size={15} />
          </a>
          <a
            className="button button-secondary"
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Download resume <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="hero-socials">
          {personalInfo.githubUrl && (
            <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer">
              <Github size={16} /> GitHub
            </a>
          )}
          {personalInfo.linkedinUrl && (
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn
            </a>
          )}
        </div>
      </div>
      <div className="hero-portrait-wrap">
        <img
          src={personalInfo.profileImage}
          alt="Abhin"
          className="hero-portrait"
          onError={e => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextElementSibling.style.display = 'grid';
          }}
        />
        <div className="portrait-fallback" aria-hidden="true">
          A<span>.</span>
        </div>
        <span className="portrait-caption">DEVELOPER · KERALA, IN</span>
      </div>
    </section>
  );
}
