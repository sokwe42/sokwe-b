import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import "@/app/ai-coaching/ai.css";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ai" });

  return {
    title: t("hero_title"),
    description: t("hero_desc"),
  };
}

export default async function AICoaching() {
  const t = await getTranslations("ai");

  const coachingAreas = [
    { icon: "🤖", title: t("area1_title"), text: t("area1_text") },
    { icon: "🧠", title: t("area2_title"), text: t("area2_text") },
    { icon: "💼", title: t("area3_title"), text: t("area3_text") },
  ];

  const coachingSteps = [t("step1"), t("step2"), t("step3"), t("step4")];

  return (
    <>
      <Navbar />
      <main className="ai-page">
        <section className="ai-hero">
          <div className="ai-hero-center">
            <span>{t("badge")}</span>
            <h1>
              {t("hero_title")}<br />
              <span className="ai-gradient-text">{t("hero_highlight")}</span>
            </h1>
            <p>{t("hero_desc")}</p>
            <div className="ai-hero-buttons">
              <a href="#book-session">{t("book_session")}</a>
              <a href="#coaching-areas" className="outline-btn">{t("explore_coaching")}</a>
            </div>
          </div>
          <div className="ai-hero-pills">
            <div className="ai-pill"><span>🤖</span><div><strong>{t("pill1_title")}</strong><p>{t("pill1_desc")}</p></div></div>
            <div className="ai-pill"><span>🧠</span><div><strong>{t("pill2_title")}</strong><p>{t("pill2_desc")}</p></div></div>
            <div className="ai-pill"><span>💼</span><div><strong>{t("pill3_title")}</strong><p>{t("pill3_desc")}</p></div></div>
          </div>
        </section>

        <section className="coaching-section" id="coaching-areas">
          <div className="section-heading">
            <span>{t("areas_badge")}</span>
            <h2>{t("areas_title")}</h2>
            <p>{t("areas_desc")}</p>
          </div>
          <div className="coaching-grid">
            {coachingAreas.map((area) => (
              <div className="coaching-card" key={area.title}>
                <span>{area.icon}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ai-process">
          <div className="process-left">
            <span>{t("process_badge")}</span>
            <h2>{t("process_title")}</h2>
            <p>{t("process_desc")}</p>
          </div>
          <div className="process-list">
            {coachingSteps.map((step, index) => (
              <div className="process-item" key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ai-featured">
          <div className="featured-card">
            <span>{t("featured_badge")}</span>
            <h2>{t("featured_title")}</h2>
            <p>{t("featured_desc")}</p>
            <div className="featured-tags">
              <span>{t("tag1")}</span>
              <span>{t("tag2")}</span>
              <span>{t("tag3")}</span>
            </div>
          </div>
          <div className="featured-points">
            <h3>{t("outline_title")}</h3>
            <ul>
              <li>{t("outline1")}</li>
              <li>{t("outline2")}</li>
              <li>{t("outline3")}</li>
              <li>{t("outline4")}</li>
            </ul>
          </div>
        </section>

        <section className="book-section" id="book-session">
          <span>{t("book_badge")}</span>
          <h2>{t("book_title")}</h2>
          <p>{t("book_desc")}</p>
          <a href="https://calendly.com/aloopascal" target="_blank" rel="noopener noreferrer" className="book-btn">
            {t("book_btn")}
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
