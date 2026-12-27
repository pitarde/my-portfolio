import { useState } from 'react';
import { projects } from '../data/projects.js';
import ParticleWave from './backgrounds/ParticleWave.jsx';
import Chips from './Chips.jsx';
import ExternalLinks from './ExternalLinks.jsx';
import FlipDialog from './FlipDialog.jsx';

function ProjectTop({ project, alt }) {
  return (
    <>
      <img className="project-logo" src={project.logo} alt={alt} width="88" height="88" />
      <div>
        <h3>{project.name}</h3>
        <p className="project-kind">{project.kind}</p>
      </div>
    </>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null); // { project, card }

  return (
    <section className="section section-light" id="projects">
      <ParticleWave />
      <div className="wrap">
        <h2>My projects</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.id} id={project.id} className="project glass glass-light rise">
              <ProjectTop project={project} alt={`${project.name} logo`} />
              <p>{project.summary}</p>
              <Chips items={project.stack} label="Built with" />
              <div className="project-actions">
                <button
                  type="button"
                  className="button button-red"
                  data-opens
                  aria-haspopup="dialog"
                  aria-label={`See how I built ${project.name}`}
                  onClick={(event) => setOpen({ project, card: event.currentTarget.closest('article') })}
                >
                  See how I built it
                </button>
                <div className="link-row"><ExternalLinks links={project.links} /></div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {open && (
        <FlipDialog
          key={open.project.id}
          card={open.card}
          kind="story"
          label={`How I built ${open.project.name}`}
          onClose={() => setOpen(null)}
          front={
            <div className="card-copy">
              <ProjectTop project={open.project} alt="" />
              <p>{open.project.summary}</p>
            </div>
          }
          caption={<ExternalLinks links={open.project.links} />}
        >
          <div className="story-text" tabIndex={0}>
            <div className="story-top">
              <img src={open.project.logo} alt="" width="72" height="72" />
              <div><h3>{open.project.name}</h3><p>{open.project.kind}</p></div>
            </div>
            {[
              ['The problem', open.project.story.problem],
              ['What I did', open.project.story.work],
              ['The result', open.project.story.result],
            ].map(([title, text]) => (
              <div key={title} className="story-row"><h4>{title}</h4><p>{text}</p></div>
            ))}
          </div>
        </FlipDialog>
      )}
    </section>
  );
}
