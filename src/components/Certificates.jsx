import { useState } from 'react';
import { certificates } from '../data/certificates.js';
import { profile } from '../data/profile.js';
import Waves from './backgrounds/Waves.jsx';
import ExternalLinks from './ExternalLinks.jsx';
import FlipDialog from './FlipDialog.jsx';

export default function Certificates() {
  const [open, setOpen] = useState(null); // { certificate, card }
  const shown = open?.certificate;

  return (
    <section className="section section-light" id="certificates">
      <Waves />
      <div className="wrap">
        <h2>Certificates and training</h2>
        <ul className="certificate-grid">
          {certificates.map((certificate) => (
            <li key={certificate.id} className="glass glass-light rise">
              <button
                type="button"
                className="certificate"
                data-opens
                aria-haspopup="dialog"
                onClick={(event) => setOpen({ certificate, card: event.currentTarget.closest('li') })}
              >
                <span className="certificate-date">{certificate.date}</span>
                <span className="certificate-title">{certificate.title}</span>
                <span className="certificate-issuer">{certificate.issuer}</span>
                <img className="certificate-peek" src={certificate.image} alt="" loading="lazy" />
                <span className="certificate-cue">View certificate</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {shown && (
        <FlipDialog
          key={shown.id}
          card={open.card}
          kind="certificate-view"
          label={`Certificate: ${shown.title}`}
          onClose={() => setOpen(null)}
          front={
            <>
              <span className="certificate-date">{shown.date}</span>
              <strong>{shown.title}</strong>
            </>
          }
          caption={
            <>
              <strong>{shown.title}</strong>
              {shown.verify && <ExternalLinks links={[shown.verify]} />}
            </>
          }
        >
          <img
            src={shown.image}
            alt={`${shown.title} certificate awarded to ${profile.firstName} ${profile.lastName}, ${shown.date}`}
          />
        </FlipDialog>
      )}
    </section>
  );
}
