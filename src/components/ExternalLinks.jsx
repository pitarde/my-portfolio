export default function ExternalLinks({ links }) {
  return links.map(({ label, url }) => (
    <a key={url} className="text-link" href={url} target="_blank" rel="noreferrer">{label}</a>
  ));
}
