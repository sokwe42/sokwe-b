import { Link } from "@/i18n/navigation";

export default function FeatureCard({ href, title, desc, more }) {
  const content = (
    <>
      <h2>{title}</h2>
      <p>{desc}</p>
      <span className="br-more">{more} →</span>
    </>
  );

  // Same-page anchors skip the locale-aware Link, which would add a locale prefix.
  if (href.startsWith("#")) {
    return <a href={href} className="br-feature">{content}</a>;
  }

  return <Link href={href} className="br-feature">{content}</Link>;
}
