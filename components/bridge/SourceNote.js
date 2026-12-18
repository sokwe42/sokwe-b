export default function SourceNote({ note }) {
  return (
    <li className="br-source">
      <p className="br-claim">{note.claim}</p>
      <p className="br-ref">{note.src}</p>
      <a className="br-out" href={note.url} target="_blank" rel="noopener noreferrer">
        {note.site} ↗<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}
