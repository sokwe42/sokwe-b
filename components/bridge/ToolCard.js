// A logo goes in public/logos/tools/ and its file name in the sheet's Logo column.
// Without one, the slot shows the tool's first letter so the card never looks broken.
export default function ToolCard({ tool }) {
  return (
    <article className="br-tool">
      <div className="br-tool-head">
        <div className="br-logo" aria-hidden="true">
          {tool.logo ? (
            // eslint-disable-next-line @next/next/no-img-element -- small static logos, SVG included
            <img src={`/logos/tools/${tool.logo}`} alt="" width={30} height={30} loading="lazy" />
          ) : (
            <span>{tool.name.charAt(0)}</span>
          )}
        </div>
        <div>
          <h3>{tool.name}</h3>
          <p className="br-tool-company">{tool.company}</p>
        </div>
      </div>
      <p className="br-tool-line">{tool.line}</p>
      <a className="br-out" href={tool.url} target="_blank" rel="noopener noreferrer">
        {tool.site} ↗<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </article>
  );
}
