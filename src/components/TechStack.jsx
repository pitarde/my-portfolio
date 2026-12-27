import { techStack } from '../data/techStack.js';
import DiagonalBars from './backgrounds/DiagonalBars.jsx';

export default function TechStack() {
  return (
    <section className="section section-maroon" id="stack">
      <DiagonalBars />
      <div className="wrap">
        <h2>Tech stack</h2>
        <div className="stack-grid">
          {techStack.map(({ title, items }) => (
            <div key={title} className="stack-card glass glass-dark rise">
              <h3>{title}</h3>
              <ul>
                {items.map(({ name, icon }) => (
                  <li key={name} className="tech">
                    <span className="tech-tile"><img src={icon} alt={name} width="40" height="40" /></span>
                    <span className="tech-name" aria-hidden="true">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
