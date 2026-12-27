import { profile } from '../data/profile.js';
import Sunburst from './backgrounds/Sunburst.jsx';

export default function Contact() {
  return (
    <section className="section section-maroon" id="contact">
      <Sunburst />
      <div className="wrap contact-row">
        <h2>Let’s work together</h2>
        <div className="contact-card glass glass-dark rise">
          <p>Let’s talk about your project, a job or anything you’ve seen here.</p>
          <a className="button button-cream" href={`mailto:${profile.email}`}>Email me</a>
          <p className="contact-email">{profile.email}</p>
          <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">See my code on GitHub</a>
        </div>
      </div>
    </section>
  );
}
