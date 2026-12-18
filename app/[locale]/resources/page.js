import { getTranslations } from "next-intl/server";

import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import PageHero from "@/components/bridge/PageHero.js";
import FeatureCard from "@/components/bridge/FeatureCard.js";
import LinkCard from "@/components/bridge/LinkCard.js";
import { bridgeFonts } from "@/lib/fonts.js";
import topics from "@/lib/data/sources.json";

import "@/app/resources.css";

// Printed in The Bridge book, so this address must never change.

const helplines = [
  { key: "help_1", href: "https://findahelpline.com", site: "findahelpline.com" },
  { key: "help_2", href: "https://befrienders.org", site: "befrienders.org" },
];

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "resources" });

  return {
    title: t("meta_title"),
    description: t("meta_desc"),
  };
}

export default async function ResourcesPage() {
  const t = await getTranslations("resources");
  const planSteps = t.raw("plan_steps");

  const cards = [
    { href: "/personality-test", key: "card_test" },
    { href: "#bridge-plan", key: "card_plan" },
    { href: "/resources/current-ai-tools", key: "card_tools" },
    { href: "/resources/sources", key: "card_sources" },
  ];

  return (
    <>
      <Navbar />

      <main className={`br ${bridgeFonts}`}>
        <PageHero
          tall
          crumbs={[{ href: "/", label: t("crumb_home") }, { href: "/resources", label: t("crumb_resources") }]}
          hand={t("hand")}
          title={t("title")}
          lede={t("lede")}
        />

        <section className="br-mist">
          <div className="br-wrap br-features">
            {cards.map((c) => (
              <FeatureCard
                key={c.key}
                href={c.href}
                title={t(`${c.key}_title`)}
                desc={t(`${c.key}_desc`)}
                more={t(`${c.key}_more`)}
              />
            ))}
          </div>
        </section>

        {/* BRIDGE PLAN */}
        <section id="bridge-plan" className="br-plan br-mist">
          <div className="br-wrap br-plan-grid">
            <div className="br-plan-copy">
              <p className="br-hand">{t("plan_hand")}</p>
              <h2 className="br-h2">{t("plan_title")}</h2>
              <p className="br-lead">{t("plan_desc")}</p>
              <div className="br-actions">
                {/* A plain <a>: the PDF sits in public/, outside the locale prefix */}
                <a className="br-btn" href="/resources/the-bridge-plan.pdf" download>{t("plan_cta")}</a>
              </div>
              <p className="br-note">{t("plan_note")}</p>
            </div>
            <div className="br-sheet" aria-hidden="true">
              <p className="br-sheet-label">{t("plan_sheet_label")}</p>
              <ol>
                {planSteps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
          </div>
        </section>

        {/* SOURCES */}
        <section id="sources" className="br-section">
          <div className="br-wrap br-stack">
            <div className="br-intro">
              <p className="br-hand">{t("sources_hand")}</p>
              <h2 className="br-h2">{t("sources_title")}</h2>
              <p className="br-lead">{t("sources_desc")}</p>
            </div>
            <div className="br-links">
              {topics.map((topic) => (
                <LinkCard
                  key={topic.id}
                  href={`/resources/sources#${topic.id}`}
                  title={topic.title}
                  meta={t("sources_count", { chapters: topic.chapters, count: topic.notes.length })}
                  more={t("sources_more")}
                />
              ))}
            </div>
          </div>
        </section>

        {/* HELPLINES */}
        <section className="br-help br-mist">
          <div className="br-wrap br-help-grid">
            <div className="br-help-copy">
              <p className="br-hand">{t("help_hand")}</p>
              <h2 className="br-h2">{t("help_title")}</h2>
              <p className="br-lead">{t("help_desc")}</p>
            </div>
            <div className="br-help-cards">
              {helplines.map((h) => (
                <a key={h.key} className="br-card" href={h.href} target="_blank" rel="noopener noreferrer">
                  <h3>{t(`${h.key}_title`)}</h3>
                  <p>{t(`${h.key}_desc`)}</p>
                  <span className="br-more">{h.site} ↗<span className="sr-only"> {t("new_tab")}</span></span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
