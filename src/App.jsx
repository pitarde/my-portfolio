import { useEffect } from 'react';
import { restBackgroundsWhileBusy } from './components/backgrounds/restBackgrounds.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import TechStack from './components/TechStack.jsx';
import About from './components/About.jsx';
import Certificates from './components/Certificates.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  useEffect(restBackgroundsWhileBusy, []);

  return (
    <div className="site" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <TechStack />
        <About />
        <Certificates />
        <Contact />
      </main>
    </div>
  );
}
