import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import BusinessForm from "@/components/BusinessForm.js";
import "@/app/for-businesses/business.css";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "biz" });

  return {
    title: t("hero_title"),
    description: t("hero_desc"),
  };
}

export default async function ForBusinesses() {
  const t = await getTranslations("biz");

  const services = [
    { icon: "🏢", title: t("service1_title"), text: t("service1_text") },
    { icon: "🎥", title: t("service2_title"), text: t("service2_text") },
    { icon: "📊", title: t("service3_title"), text: t("service3_text") },
  ];

  const processSteps = [t("process1"), t("process2"), t("process3"), t("process4")];

  return (
    <>
      <Navbar />
      <main className="business-page">
        <section className="business-hero">
          <div className="business-hero-content">
            <span>{t("badge")}</span>
            <h1>{t("hero_title")}</h1>
            <p>{t("hero_desc")}</p>
            <div className="business-hero-buttons">
              <button type="button">{t("request_training")}</button>
              <button type="button" className="outline-btn">{t("view_solutions")}</button>
            </div>
          </div>
          <div className="business-stats-grid">
            <div className="biz-stat"><strong>2,000+</strong><span>{t("stat1")}</span></div>
            <div className="biz-stat"><strong>500+</strong><span>{t("stat2")}</span></div>
            <div className="biz-stat"><strong>20+</strong><span>{t("stat3")}</span></div>
            <div className="biz-stat"><strong>AI</strong><span>{t("stat4")}</span></div>
          </div>
        </section>

        <section className="business-services">
          <div className="section-heading">
            <span>{t("solutions_badge")}</span>
            <h2>{t("solutions_title")}</h2>
            <p>{t("solutions_desc")}</p>
          </div>
          <div className="business-grid">
            {services.map((service) => (
              <div className="business-card" key={service.title}>
                <span>{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="business-process">
          <div className="process-left">
            <span>{t("process_badge")}</span>
            <h2>{t("process_title")}</h2>
            <p>{t("process_desc")}</p>
          </div>
          <div className="process-list">
            {processSteps.map((step, i) => (
              <div className="process-item" key={i}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="business-form-section">
          <div className="form-container">
            <span>{t("form_badge")}</span>
            <h2>{t("form_title")}</h2>
            <p>{t("form_desc")}</p>
            <BusinessForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
