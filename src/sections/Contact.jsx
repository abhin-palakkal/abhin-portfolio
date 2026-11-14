import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { personalInfo } from '../data/personalInfo.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const update = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = event => {
    event.preventDefault();
    if (!personalInfo.email) return;
    const body = `Name: ${form.name}
Email: ${form.email}

${form.message}`;
    const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };
  return (
    <section className="section contact-section" id="contact">
      <SectionHeading eyebrow="Get in touch" title="Let's connect." description="I'm always interested in connecting with developers, exploring opportunities, and working on interesting projects." />
      <div className="contact-layout">
        <div className="contact-details">
          <h3>Have a project in mind?</h3>
          <p>Feel free to reach out. I'd be happy to hear from you.</p>
          {personalInfo.email && <a className="contact-link" href={`mailto:${personalInfo.email}`}><Mail size={17} />{personalInfo.email}<ArrowUpRight size={14} /></a>}
          {personalInfo.githubUrl && <a className="contact-link" href={personalInfo.githubUrl} target="_blank" rel="noreferrer"><Github size={17} />GitHub<ArrowUpRight size={14} /></a>}
          {personalInfo.linkedinUrl && <a className="contact-link" href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn<ArrowUpRight size={14} /></a>}
          {!personalInfo.email && <p className="setup-note">Add your email and profile links in <code>src/data/personalInfo.js</code> to show your contact details here.</p>}
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row"><label>Name<input name="name" value={form.name} onChange={update} placeholder="Your name" required /></label><label>Email<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label></div>
          <label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="What is this about?" required /></label>
          <label>Message<textarea name="message" value={form.message} onChange={update} placeholder="Write your message..." rows="5" required /></label>
          <button className="button button-primary submit-button" type="submit" disabled={!personalInfo.email}>Send message <Send size={15} /></button>
          {!personalInfo.email && <span className="form-hint">Set your email address in personalInfo.js to enable the form.</span>}
        </form>
      </div>
    </section>
  );
}