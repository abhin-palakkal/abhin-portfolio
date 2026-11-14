import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Experience from './sections/Experience.jsx';
import Contact from './sections/Contact.jsx';
import { personalInfo } from './data/personalInfo.js';
import { experience } from './data/experience.js';
import './App.css';

export default function App() {
  return (
    <>
      <Navbar resumeUrl="/resume.pdf" hasExperience={experience.length > 0} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
