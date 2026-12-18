import { Link } from "@/i18n/navigation";

// A bordered row: title and a small line on the left, an arrow link on the right.
export default function LinkCard({ href, title, meta, more }) {
  return (
    <Link href={href} className="br-link">
      <span className="br-link-text">
        <span className="br-link-title">{title}</span>
        {meta && <span className="br-link-meta">{meta}</span>}
      </span>
      <span className="br-more">{more} →</span>
    </Link>
  );
}
