import { getTranslations } from "next-intl/server";

import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import PageHero from "@/components/bridge/PageHero.js";
import ToolCard from "@/components/bridge/ToolCard.js";
import { bridgeFonts } from "@/lib/fonts.js";
import { getAiTools } from "@/lib/aiTools";

import "@/app/resources.css";

// Printed in The Bridge book, so this address must never change.
// The list is edited in the "AI Tools" tab of the Google Sheet; an edit shows
// here within an hour.
export const revalidate = 3600;

const tips = ["tip_1", "tip_2", "tip_3", "tip_4"];

const mail = (chunks) => <a href="mailto:info@sokwe-b.com">{chunks}</a>;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tools" });

  return {
    title: t("meta_title"),
    description: t("meta_desc"),
  };
}

export default async function AiToolsPage({ params }) {
  const { locale } = await params;
  const t = await getTranslations("tools");
  const tr = await getTranslations("resources");
  const { groups, reviewed } = await getAiTools();

  const toolCount = groups.reduce((n, g) => n + g.tools.length, 0);
  const reviewedLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(reviewed);

  return (
    <>
      <Navbar />

      <main className={`br ${bridgeFonts}`}>
        <PageHero
          crumbs={[{ href: "/resources", label: tr("crumb_hub") }, { href: "/resources/current-ai-tools", label: t("crumb") }]}
          hand={t("hand", { tools: toolCount, groups: groups.length })}
          fresh={t("reviewed", { date: reviewedLabel })}
          title={t("title")}
          lede={t("lede")}
        >
          <nav className="br-jump" aria-label={t("jump_label")}>
            {groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}
          </nav>
        </PageHero>

        <section className="br-groups">
          <div className="br-wrap">
            {groups.map((g) => (
              <div key={g.id} id={g.id} className="br-group">
                <div className="br-group-head">
                  <span className="br-count">{t("count", { count: g.tools.length })}</span>
                  <h2>{g.title}</h2>
                  {g.intro && <p>{g.intro}</p>}
                </div>
                <div className="br-group-body br-tools">
                  {g.tools.map((tool) => <ToolCard key={tool.name} tool={tool} />)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="br-tips br-mist">
          <div className="br-wrap br-stack">
            <div className="br-intro">
              <p className="br-hand">{t("tips_hand")}</p>
              <h2 className="br-h2">{t("tips_title")}</h2>
            </div>
            <div className="br-tips-grid">
              {tips.map((key) => (
                <div key={key} className="br-card">
                  <h3>{t(`${key}_title`)}</h3>
                  <p>{t(`${key}_desc`)}</p>
                </div>
              ))}
            </div>
            <p className="br-small">{t.rich("missing", { mail })}</p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
