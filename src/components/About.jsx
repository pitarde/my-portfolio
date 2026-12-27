import { profile } from '../data/profile.js';
import Circuit from './backgrounds/Circuit.jsx';
import Chips from './Chips.jsx';

export default function About() {
  const { about, strengths, education, process, resume } = profile;

  return (
    <section className="section section-dark" id="about">
      <Circuit />
      <div className="wrap about-grid">
        <div className="about-text">
          <h2><span>About</span><br />me</h2>
          {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <Chips items={strengths} label="My strengths" />
          <div className="education">
            <h3>Education</h3>
            <p>{education.course}</p>
            <p className="major">{education.major}</p>
            <p>{education.school}</p>
            <p>{education.status}</p>
          </div>
          <div className="actions">
            <a className="button button-red" href={resume} target="_blank" rel="noreferrer">View my résumé</a>
            <a className="button button-glass" href="#certificates">See my certificates</a>
          </div>
        </div>

        <div className="process glass glass-dark rise">
          <h3>My full-stack process</h3>
          <ol>
            {process.map(({ step, text }, i) => (
              <li key={step}>
                <span className="step-number" aria-hidden="true">{i + 1}</span>
                <div><strong>{step}</strong><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
