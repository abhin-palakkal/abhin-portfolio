import SectionHeading from '../components/SectionHeading.jsx';
import { experience } from '../data/experience.js';

export default function Experience() {
  if (!experience.length) return null;
  return (
    <section className="section" id="experience">
      <SectionHeading eyebrow="Where I've worked" title="Experience." />
      <div className="experience-list">{experience.map((item, index) => <article className="experience-item" key={`${item.company}-${index}`}><div className="experience-date">{item.duration}</div><div className="experience-details"><h3>{item.position}</h3><div className="experience-company">{item.company}{item.employmentType && ` · ${item.employmentType}`}</div><p>{item.description}</p></div></article>)}</div>
    </section>
  );
}