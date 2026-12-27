import { profile } from '../data/profile.js';

const links = [
  { label: 'Projects', to: '#projects' },
  { label: 'Stack', to: '#stack' },
  { label: 'About', to: '#about' },
  { label: 'Contact', to: '#contact' },
];

export default function Header() {
  return (
    <header className="header">
      <div className="header-bar">
        <a className="brand" href="#top">{profile.firstName} {profile.lastName}</a>
        <nav aria-label="Main">
          {links.map(({ label, to }) => (
            <a key={to} href={to}>{label}</a>
          ))}
        </nav>
        <div className="progress" aria-hidden="true" />
      </div>
    </header>
  );
}
