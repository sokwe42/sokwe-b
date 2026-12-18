import { Link } from "@/i18n/navigation";

// Dark hero used at the top of every Bridge resources page.
// `crumbs` is a list of { href, label }; the last label is the current page.
export default function PageHero({ crumbs, hand, fresh, title, lede, tall = false, children }) {
  const current = crumbs[crumbs.length - 1];

  return (
    <section className={`br-hero ${tall ? "br-hero-tall" : ""}`}>
      <div className="br-wrap">
        <p className="br-crumb">
          {crumbs.slice(0, -1).map((c) => (
            <span key={c.href}><Link href={c.href}>{c.label}</Link> / </span>
          ))}
          <span aria-current="page">{current.label}</span>
        </p>
        <div className="br-hero-tags">
          {hand && <span className="br-hand">{hand}</span>}
          {fresh && <span className="br-fresh">{fresh}</span>}
        </div>
        <h1 className="br-title">{title}</h1>
        {lede && <p className="br-hero-lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
