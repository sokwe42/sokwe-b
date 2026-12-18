import { getTranslations } from "next-intl/server";

import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import PageHero from "@/components/bridge/PageHero.js";
import SourceNote from "@/components/bridge/SourceNote.js";
import { bridgeFonts } from "@/lib/fonts.js";
import topics from "@/lib/data/sources.json";

import "@/app/resources.css";

// The topic ids are linked from /resources and must not change.
// Update this date whenever the links in lib/data/sources.json are checked.
const LAST_CHECKED = new Date("2026-12-17");

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sources" });

  return {
    title: t("meta_title"),
    description: t("meta_desc"),
  };
}

export default async function SourcesPage({ params }) {
  const { locale } = await params;
  const t = await getTranslations("sources");
  const tr = await getTranslations("resources");
  const checked = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(LAST_CHECKED);

  return (
    <>
      <Navbar />

      <main className={`br ${bridgeFonts}`}>
        <PageHero
          crumbs={[{ href: "/resources", label: tr("crumb_hub") }, { href: "/resources/sources", label: t("crumb") }]}
          hand={t("hand")}
          fresh={t("checked", { date: checked })}
          title={t("title")}
          lede={t("lede")}
        >
          <nav className="br-jump" aria-label={t("jump_label")}>
            {topics.map((topic) => <a key={topic.id} href={`#${topic.id}`}>{topic.title}</a>)}
          </nav>
        </PageHero>

        <section className="br-groups">
          <div className="br-wrap">
            {topics.map((topic) => (
              <div key={topic.id} id={topic.id} className="br-group">
                <div className="br-group-head">
                  <h2>{topic.title}</h2>
                  <p className="br-link-meta">{t("count", { chapters: topic.chapters, count: topic.notes.length })}</p>
                </div>
                <ol className="br-group-body br-notes">
                  {topic.notes.map((note) => <SourceNote key={note.url + note.claim} note={note} />)}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section className="br-band br-mist">
          <div className="br-wrap br-band-grid">
            <div className="br-intro">
              <h2>{t("band_title")}</h2>
              <p className="br-lead">{t("band_desc")}</p>
            </div>
            <a className="br-btn" href="mailto:info@sokwe-b.com?subject=Sources%20page">{t("band_cta")}</a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
