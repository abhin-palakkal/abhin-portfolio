import SectionHeading from '../components/SectionHeading.jsx';

export default function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading
        eyebrow="A little introduction"
        title="A little about me."
      />

      <div className="about-layout">
        <p className="about-lead">
          I'm a MERN Stack Developer who enjoys turning ideas into practical,
          user-friendly web applications.
        </p>

        <div className="about-copy">
          <p>
            I work primarily with React.js, Node.js, Express.js, and MongoDB,
            building responsive interfaces, REST APIs, and full-stack
            applications. I've also explored Web3 development, including wallet
            integration and blockchain-based projects.
          </p>

          <p>
            Through internships and personal projects, I've gained hands-on
            experience working across frontend and backend development. I'm
            always interested in learning new technologies, solving problems,
            and improving the way I build software.
          </p>
        </div>
      </div>
    </section>
  );
}
