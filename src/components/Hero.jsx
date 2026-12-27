import { profile } from '../data/profile.js';
import portrait from '../assets/photo/ken.webp';
import portraitGlow from '../assets/photo/ken-glow.webp';
import Hexagons from './backgrounds/Hexagons.jsx';

export default function Hero() {
  const { firstName, lastName, quote, numbers } = profile;

  return (
    <section className="hero" aria-label="Introduction">
      <Hexagons />
      <div className="hero-inner">
        {/* Back to front: the photo's red glow, the big outlined name, then the cut-out photo. */}
        <div className="portrait portrait-glow"><img src={portraitGlow} alt="" width="1086" height="1448" /></div>
        <div className="big-name" aria-hidden="true"><span>{firstName}</span><span>{lastName}</span></div>
        <div className="portrait">
          <img src={portrait} alt={`Portrait of ${firstName} ${lastName}`} width="1086" height="1448" />
        </div>

        <div className="hero-grid">
          <div className="intro">
            <h1>{firstName}<br />{lastName}</h1>
            <p>{quote}</p>
            <div className="actions">
              <a className="button button-red" href="#projects">See my projects</a>
              <a className="button button-glass" href="#contact">Let’s talk</a>
            </div>
          </div>
          <ul className="numbers glass glass-dark">
            {numbers.map(({ value, label }) => (
              <li key={label}><strong>{value}</strong><span>{label}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
