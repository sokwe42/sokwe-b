import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import JobApplicationForm from "@/components/JobApplicationForm.js";
import "@/app/careers/careers.css";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "jobs" });

  return {
    title: t("hero_title"),
    description: t("hero_desc"),
  };
}

export default async function Careers() {
  const t = await getTranslations("jobs");

  const roles = [
    { title: t("role1_title"), type: t("role1_type"), text: t("role1_text") },
    { title: t("role2_title"), type: t("role2_type"), text: t("role2_text") },
    { title: t("role3_title"), type: t("role3_type"), text: t("role3_text") },
  ];

  return (
    <>
      <Navbar />
      <main className="jobs-page">
        <section className="jobs-hero">
          <div className="jobs-hero-top">
            <div className="jobs-hero-content">
              <span>{t("badge")}</span>
              <h1>{t("hero_title")}</h1>
              <p>{t("hero_desc")}</p>
              <div className="jobs-hero-buttons">
                <button type="button">{t("view_roles")}</button>
                <button type="button" className="outline-btn">{t("send_application")}</button>
              </div>
            </div>
          </div>
          <div className="jobs-hero-cards">
            <div className="jobs-mini-card"><span>🚀</span><strong>{t("mini1_title")}</strong><p>{t("mini1_desc")}</p></div>
            <div className="jobs-mini-card"><span>🌍</span><strong>{t("mini2_title")}</strong><p>{t("mini2_desc")}</p></div>
            <div className="jobs-mini-card"><span>💡</span><strong>{t("mini3_title")}</strong><p>{t("mini3_desc")}</p></div>
          </div>
        </section>

        <section className="roles-section">
          <div className="section-heading">
            <span>{t("roles_badge")}</span>
            <h2>{t("roles_title")}</h2>
            <p>{t("roles_desc")}</p>
          </div>
          <div className="roles-grid">
            {roles.map((role) => (
              <div className="role-card" key={role.title}>
                <span>{role.type}</span>
                <h3>{role.title}</h3>
                <p>{role.text}</p>
                <button type="button">{t("apply_interest")}</button>
              </div>
            ))}
          </div>
        </section>

        <section className="culture-section">
          <div className="culture-left">
            <span>{t("culture_badge")}</span>
            <h2>{t("culture_title")}</h2>
            <p>{t("culture_desc")}</p>
          </div>
          <div className="culture-grid">
            <div>{t("culture1")}</div>
            <div>{t("culture2")}</div>
            <div>{t("culture3")}</div>
            <div>{t("culture4")}</div>
          </div>
        </section>

        <section className="application-section">
          <div className="form-container">
            <span>{t("form_badge")}</span>
            <h2>{t("form_title")}</h2>
            <p>{t("form_desc")}</p>
            <JobApplicationForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
