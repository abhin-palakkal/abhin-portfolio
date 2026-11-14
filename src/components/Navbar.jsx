import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ resumeUrl, hasExperience = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const links = [
    ['Home', 'home'],
    ['About', 'about'],
    ['Skills', 'skills'],
    ['Projects', 'projects'],
    ...(hasExperience ? [['Experience', 'experience']] : []),
    ['Contact', 'contact'],
  ];

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        {/* Brand */}
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Abhin home"
        >
          ABHIN<span>.</span>
        </a>

        {/* Mobile menu button */}
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {/* Navigation links */}
        <div className={`nav-content ${menuOpen ? 'is-open' : ''}`}>
          <div className="nav-links">
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </div>

          {/* Resume button */}
          {resumeUrl && (
            <a
              className="nav-resume"
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Resume <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}
