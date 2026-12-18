import Image from "next/image";
import { getTranslations } from "next-intl/server";

import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import FeatureCard from "@/components/bridge/FeatureCard.js";
import BulkOrderForm from "@/components/BulkOrderForm.js";
import { Link } from "@/i18n/navigation";
import { bridgeFonts } from "@/lib/fonts.js";
import { book } from "@/lib/book";

import "@/app/resources.css";
import "@/app/book.css";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sokwe-b.com").replace(/\/$/, "");

const pointIcons = [
  <svg key="you" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>,
  <svg key="skills" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg>,
  <svg key="plan" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18 Q12 4 21 18" /><path d="M2 18h20M7 18v-3M12 18v-6M17 18v-3" /></svg>,
];

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "book" });

  return {
    title: t("meta_title"),
    description: t("meta_desc"),
    openGraph: {
      title: `${book.title}: ${book.subtitle}`,
      description: t("meta_desc"),
      images: [{ url: book.cover.src, width: book.cover.width, height: book.cover.height, alt: t("cover_alt") }],
      type: "book",
    },
  };
}

// schema.org Book, so search engines can show the ISBNs, author and both editions.
function bookJsonLd(locale) {
  const edition = (format, { isbn, price, url }) => ({
    "@type": "Book",
    bookFormat: `https://schema.org/${format}`,
    isbn,
    ...(url && price ? { offers: { "@type": "Offer", url, price, availability: "https://schema.org/InStock" } } : {}),
  });

  return {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    alternativeHeadline: book.subtitle,
    author: { "@type": "Person", name: book.author },
    publisher: { "@type": "Organization", name: book.publisher },
    datePublished: String(book.year),
    image: `${SITE_URL}${book.cover.src}`,
    url: `${SITE_URL}/${locale}/the-bridge-book`,
    inLanguage: "en",
    workExample: [edition("Paperback", book.paperback), edition("EBook", book.ebook)],
  };
}

function BuyCard({ title, price, desc, url, t }) {
  return (
    <div className="bk-buy">
      <h3>{title}</h3>
      {price && <p className="bk-price">{price}</p>}
      <p className="bk-buy-desc">{desc}</p>
      {url ? (
        <a className="bk-buy-btn" href={url} target="_blank" rel="noopener noreferrer">
          {t("buy_on")} <AmazonMark small />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <span className="bk-buy-btn bk-buy-soon">{t("coming_soon")}</span>
      )}
    </div>
  );
}

// The official badge, once it's in public/book/. Never redraw or recolour it.
function AmazonMark({ small = false }) {
  if (!book.amazonBadge) return <span className="bk-amazon-word">Amazon</span>;
  // eslint-disable-next-line @next/next/no-img-element -- brand file used as supplied
  return <img className={small ? "bk-amazon-sm" : "bk-amazon"} src={book.amazonBadge} alt="Amazon" />;
}

export default async function BookPage({ params }) {
  const { locale } = await params;
  const t = await getTranslations("book");
  const tr = await getTranslations("resources");
  const glance = t.raw("glance");
  const points = t.raw("for_points");
  const chapters = t.raw("chapters");
  const people = t.raw("people");

  const resources = [
    { href: "/personality-test", title: tr("card_test_title"), key: "res_test" },
    { href: "/resources#bridge-plan", title: tr("card_plan_title"), key: "res_plan" },
    { href: "/resources/current-ai-tools", title: tr("card_tools_title"), key: "res_tools" },
    { href: "/resources/sources", title: tr("card_sources_title"), key: "res_sources" },
  ];

  return (
    <>
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd(locale)).replace(/</g, "\\u003c") }}
      />

      <main className={`br ${bridgeFonts}`}>
        {/* HERO */}
        <section className="bk-hero">
          <div className="br-wrap bk-hero-grid">
            <div className="bk-hero-copy">
              <div className="bk-tags">
                <span className="bk-presents">{t("presents")}</span>
                <span className="bk-pill">{t("format_pill")}</span>
              </div>
              {/* Book title is a brand, so it stays in English in every locale */}
              <h1 className="bk-title" dir="ltr">The <span className="bk-grad">Bridge</span></h1>
              <p className="bk-subtitle" dir="ltr">{book.subtitle}</p>
              <p className="br-hero-lede">{t("lede")}</p>
              <div className="br-actions">
                <a className="br-btn" href="#get-the-book">{t("cta_get")}</a>
                <a className="bk-ghost" href="#inside">{t("cta_inside")}</a>
              </div>
              <ul className="bk-glance" aria-label={t("glance_label")}>
                {glance.map((g) => <li key={g.label}><strong>{g.value}</strong><span>{g.label}</span></li>)}
              </ul>
            </div>
            <div className="bk-cover-wrap">
              <div className="bk-cover">
                <Image src={book.cover.src} width={book.cover.width} height={book.cover.height} alt={t("cover_alt")} sizes="340px" priority />
              </div>
            </div>
          </div>
        </section>

        {/* WHO IT'S FOR */}
        <section className="br-section">
          <div className="br-wrap bk-for">
            <div className="bk-intro">
              <p className="br-hand">{t("for_hand")}</p>
              <h2 className="br-h2 bk-h2">{t("for_title")}</h2>
              <p className="br-lead">{t("for_desc")}</p>
            </div>
            <div className="bk-points">
              {points.map((p, i) => (
                <article key={p.title} className="bk-point">
                  {pointIcons[i]}
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT'S INSIDE */}
        <section id="inside" className="br-section br-mist">
          <div className="br-wrap">
            <div className="bk-intro bk-center">
              <p className="br-hand">{t("inside_hand")}</p>
              <h2 className="br-h2 bk-h2">{t("inside_title")}</h2>
              <p className="br-lead">{t("inside_desc")}</p>
            </div>
            <ol className="bk-chapters">
              {chapters.map((c) => (
                <li key={c.n} className="bk-chapter">
                  <span className="br-count bk-badge">{c.n}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* THE PEOPLE IN THE BOOK */}
        <section className="br-section">
          <div className="br-wrap bk-for">
            <div className="bk-intro">
              <p className="br-hand">{t("people_hand")}</p>
              <h2 className="br-h2 bk-h2">{t("people_title")}</h2>
              <p className="br-lead">{t("people_desc")}</p>
            </div>
            <div className="bk-people">
              {people.map((p) => (
                <article key={p.name} className="br-card bk-person">
                  <h3>{p.name}</h3>
                  <p className="bk-person-place">{p.place}</p>
                  <p>{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* QUOTE */}
        <section className="bk-quote">
          <figure className="br-wrap">
            <blockquote>{t("quote")}</blockquote>
            <figcaption className="br-hand">{t("quote_by")}</figcaption>
          </figure>
        </section>

        {/* AUTHOR */}
        <section className="br-section">
          <div className="br-wrap bk-author">
            <p className="br-hand">{t("author_hand")}</p>
            <h2 className="br-h2 bk-h2">{book.author}</h2>
            <p className="br-lead">{t("author_bio")}</p>
            <p className="bk-author-course">
              {t("author_course")} <Link className="br-more" href="/">{t("author_course_link")} →</Link>
            </p>
          </div>
        </section>

        {/* RESOURCES */}
        <section className="br-section br-mist">
          <div className="br-wrap br-stack">
            <div className="bk-res-head">
              <div className="br-intro">
                <p className="br-hand">{t("res_hand")}</p>
                <h2 className="br-h2">{t("res_title")}</h2>
                <p className="br-lead">{t("res_desc")}</p>
              </div>
              <Link className="br-more" href="/resources">{t("res_all")} →</Link>
            </div>
            <div className="bk-res">
              {resources.map((r) => (
                <FeatureCard key={r.key} href={r.href} title={r.title} desc={t(`${r.key}_desc`)} more={t(`${r.key}_more`)} />
              ))}
            </div>
          </div>
        </section>

        {/* GET THE BOOK */}
        <section id="get-the-book" className="bk-get">
          <div className="br-wrap bk-get-grid">
            <div className="bk-get-copy">
              <span className="bk-edition">{t("edition", { year: book.year })}</span>
              <h2>{t("get_title")}</h2>
              <p className="bk-get-desc">{t("get_desc")}</p>
              <div className="bk-available"><span>{t("available_on")}</span><AmazonMark /></div>
              <p className="bk-isbn">
                {t("isbn_print", { isbn: book.paperback.isbn })}<br />
                {t("isbn_ebook", { isbn: book.ebook.isbn })}
              </p>
            </div>
            <div className="bk-get-cards">
              <BuyCard
                t={t}
                title={t("paperback")}
                price={book.paperback.price}
                desc={[t("paperback_desc"), book.paperback.delivery].filter(Boolean).join(" ")}
                url={book.paperback.url}
              />
              <BuyCard t={t} title={t("ebook")} price={book.ebook.price} desc={t("ebook_desc")} url={book.ebook.url} />
              <BulkOrderForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
