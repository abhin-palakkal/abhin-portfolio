import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/personalInfo.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="brand" href="#home">ABHIN<span>.</span></a>
        <p>© {year} Abhin. Built with care.</p>
        <div className="footer-links">
          {personalInfo.githubUrl && <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>}
          {personalInfo.linkedinUrl && <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>}
          <a href="#home" aria-label="Back to top">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  );
}