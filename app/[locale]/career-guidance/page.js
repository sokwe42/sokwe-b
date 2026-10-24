import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import CareerGuidanceForm from "@/components/CareerGuidanceForm.js";
import "@/app/career-guidance/career.css";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "guidance" });

  return {
    title: t("hero_title"),
    description: t("hero_desc"),
  };
}

export default async function CareerGuidance() {
  const t = await getTranslations("guidance");

  const journeySteps = [
    { num: "01", active: true, title: t("journey1_title"), desc: t("journey1_desc") },
    { num: "02", active: false, title: t("journey2_title"), desc: t("journey2_desc") },
    { num: "03", active: false, title: t("journey3_title"), desc: t("journey3_desc") },
  ];

  const guidanceSteps = [
    { icon: "🧭", title: t("step1_title"), text: t("step1_text") },
    { icon: "🎯", title: t("step2_title"), text: t("step2_text") },
    { icon: "📚", title: t("step3_title"), text: t("step3_text") },
  ];

  const careerPaths = [
    t("path1"), t("path2"), t("path3"),
    t("path4"), t("path5"), t("path6"),
  ];

  return (
    <>
      <Navbar />
      <main className="career-page">
        <section className="career-hero">
          <div className="career-hero-card">
            <h3>{t("path_title")}</h3>
            {journeySteps.map((step) => (
              <div className="journey-step" key={step.num}>
                <div className={`journey-step-num${step.active ? " active-step" : ""}`}>{step.num}</div>
                <div className={`journey-step-line${step.num === "03" ? " last" : ""}`} />
                <div className="journey-step-body">
                  <strong>{step.title}</strong>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="career-hero-content">
            <span>{t("badge")}</span>
            <h1>{t("hero_title")}</h1>
            <p>{t("hero_desc")}</p>
            <div className="career-hero-buttons">
              <button type="button">{t("start_check")}</button>
              <button type="button" className="outline-btn">{t("explore_paths")}</button>
            </div>
          </div>
        </section>

        <section className="guidance-section">
          <div className="section-heading">
            <span>{t("how_badge")}</span>
            <h2>{t("how_title")}</h2>
            <p>{t("how_desc")}</p>
          </div>
          <div className="guidance-grid">
            {guidanceSteps.map((step) => (
              <div className="guidance-card" key={step.title}>
                <span>{step.icon}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="career-paths">
          <div className="career-paths-left">
            <span>{t("paths_badge")}</span>
            <h2>{t("paths_title")}</h2>
            <p>{t("paths_desc")}</p>
          </div>
          <div className="career-paths-grid">
            {careerPaths.map((path) => (
              <div className="career-path-card" key={path}>{path}</div>
            ))}
          </div>
        </section>

        <section className="career-cta">
          <span>{t("cta_badge")}</span>
          <h2>{t("cta_title")}</h2>
          <p>{t("cta_desc")}</p>
          <button type="button">{t("cta_btn")}</button>
        </section>

        <section className="career-form-section">
          <div className="form-container">
            <span>{t("form_badge")}</span>
            <h2>{t("form_title")}</h2>
            <p>{t("form_desc")}</p>
            <CareerGuidanceForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
