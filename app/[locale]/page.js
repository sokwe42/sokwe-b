"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";

import "@/app/home.css";

const logos = [
  { src: "/logos/Raeng.png", alt: "RAENG" },
  { src: "/logos/Jasiri.png", alt: "Jasiri" },
  { src: "/logos/54Collective.png", alt: "54 Collective" },
  { src: "/logos/UON.png", alt: "University of Nairobi" },
  { src: "/logos/Multichoice.png", alt: "Multichoice" },
  { src: "/logos/Benz.png", alt: "Mercedes Benz Fellowship" },
  { src: "/logos/edens.png", alt: "Edens" },
];

export default function Home() {
  const t = useTranslations("home");

  const heroCards = [
    {
      icon: "🏠", iconBg: "#2563eb",
      label: t("hero_card_featured"), badge: t("hero_card_coming_soon"), badgeClass: "badge-green",
      title: t("hero_card_property"), duration: "3 hrs", meta: "KSh 2,500",
      time: t("hero_card_self_paced"),
    },
    {
      icon: "⚽", iconBg: "#7c3aed",
      label: t("hero_card_featured"), badge: t("hero_card_coming_soon"), badgeClass: "badge-blue",
      title: t("hero_card_sports"), duration: "3 hrs", meta: "KSh 2,500",
      time: t("hero_card_self_paced"),
    },
    {
      icon: "🔧", iconBg: "#059669",
      label: t("hero_card_featured"), badge: t("hero_card_coming_soon"), badgeClass: "badge-amber",
      title: t("hero_card_appliance"), duration: "2 hrs 45 Min", meta: "KSh 2,500",
      time: t("hero_card_self_paced"),
    },
  ];

  const courseCategories = [
    { icon: "🧹", badge: t("badge_trades"), title: t("cat_cleaning"), text: t("cat_cleaning_desc") },
    { icon: "🔧", badge: t("badge_trades"), title: t("cat_repairs"), text: t("cat_repairs_desc") },
    { icon: "🌱", badge: t("badge_trades"), title: t("cat_garden"), text: t("cat_garden_desc") },
    { icon: "💻", title: t("cat_it"), text: t("cat_it_desc") },
    { icon: "📈", title: t("cat_business"), text: t("cat_business_desc") },
    { icon: "📊", title: t("cat_data"), text: t("cat_data_desc") },
    { icon: "🤖", title: t("cat_ai"), text: t("cat_ai_desc") },
    { icon: "🎨", title: t("cat_creative"), text: t("cat_creative_desc") },
    { icon: "💼", title: t("cat_career"), text: t("cat_career_desc") },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % logos.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroCards.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const visibleLogos = [
    logos[currentIndex % logos.length],
    logos[(currentIndex + 1) % logos.length],
    logos[(currentIndex + 2) % logos.length],
  ];

  return (
    <>
      <Navbar />

      <div className="hero-wrapper">
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-badge">{t("hero_badge")}</span>

            <h1>
              {t("hero_title_invest")} <span className="hero-highlight">{t("hero_skills")}</span><br />
              <span className="hero-highlight">{t("hero_that")}</span> {t("hero_pay_back")}
            </h1>

            <p>{t("hero_desc")}</p>

            <div className="hero-buttons">
              <Link href="/explore-courses" className="primary-btn">
                {t("browse_courses")}
              </Link>
              <Link href="#contact" className="waitlist-btn">
                {t("join_waitlist")}
              </Link>
            </div>

            <div className="hero-social-proof">
              <div className="hero-avatars">
                <span className="avatar avatar-1">AW</span>
                <span className="avatar avatar-2">BO</span>
                <span className="avatar avatar-3">CM</span>
                <span className="avatar avatar-4">DK</span>
              </div>
              <div className="hero-rating">
                <span className="stars">★★★★★</span>
                <span className="rating-score">4.9</span>
                <span className="rating-count">{t("rating_count")}</span>
              </div>
            </div>
          </div>

          <div className="hero-session-card">
            <div className="hsc-header">
              <span className="hsc-label">{heroCards[heroIndex].label}</span>
              <span className={`hsc-badge ${heroCards[heroIndex].badgeClass}`}>
                {heroCards[heroIndex].badge}
              </span>
            </div>

            <div className="hsc-body">
              <div className="hsc-icon" style={{ background: heroCards[heroIndex].iconBg }}>
                {heroCards[heroIndex].icon}
              </div>
              <div className="hsc-info">
                <h4>{heroCards[heroIndex].title}</h4>
                <p>{heroCards[heroIndex].duration} · {heroCards[heroIndex].meta}</p>
              </div>
            </div>

            <div className="hsc-time">
              <span>{heroCards[heroIndex].time}</span>
            </div>

            <div className="hsc-progress">
              <div className="hsc-progress-bar" />
            </div>

            <Link href="/explore-courses" className="hsc-explore-btn">
              {t("hero_explore")}
            </Link>
          </div>
        </section>
      </div>

      <main className="home-page">
        <section className="career-paths-section">
          <div className="career-paths-text">
            <span>{t("section_start_learning")}</span>
            <h2>{t("section_explore_title")}</h2>
            <p>{t("section_explore_desc")}</p>
            <Link href="/explore-courses" className="category-btn">
              {t("view_all_courses")}
            </Link>
          </div>

          <div className="course-carousel">
            {courseCategories.map((category) => (
              <div className="course-category-card" key={category.title}>
                <span>{category.icon}</span>
                {category.badge && (
                  <span className="category-badge">{category.badge}</span>
                )}
                <h3>{category.title}</h3>
                <p>{category.text}</p>
                <Link href="/explore-courses" className="category-btn">
                  {t("explore_courses_btn")}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="stats-section">
          <div><h2>2,000+</h2><p>{t("stat_learners")}</p></div>
          <div><h2>500+</h2><p>{t("stat_courses")}</p></div>
          <div><h2>20+</h2><p>{t("stat_paths")}</p></div>
          <div><h2>AI</h2><p>{t("stat_coaching")}</p></div>
        </section>

        <section className="trusted-section">
          <div className="trusted-top">
            <h2 className="trusted-title">{t("trusted_title")}</h2>
            <p className="trusted-text">{t("trusted_desc")}</p>
          </div>

          <div className="trusted-bottom">
            <div className="trusted-line">
              <span className="support-tag">{t("supported_by")}</span>
              <div className="logo-carousel">
                {visibleLogos.map((logo, index) => (
                  <div className="logo-card" key={`${logo.alt}-${index}`}>
                    <img src={logo.src} alt={logo.alt} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="why-section">
          <div className="section-heading">
            <span>{t("why_title")}</span>
            <h2>{t("why_subtitle")}</h2>
            <p>{t("why_desc")}</p>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon-box" style={{ background: "rgba(37,99,235,0.18)" }}>🛤️</div>
              <h3>{t("why_card1_title")}</h3>
              <p>{t("why_card1_desc")}</p>
              <span className="why-pill why-pill-outline">{t("why_card1_pill")}</span>
            </div>

            <div className="why-card">
              <div className="why-icon-box" style={{ background: "rgba(5,150,105,0.18)" }}>🔧</div>
              <h3>{t("why_card2_title")}</h3>
              <p>{t("why_card2_desc")}</p>
              <span className="why-pill why-pill-teal">{t("why_card2_pill")}</span>
            </div>

            <div className="why-card">
              <div className="why-icon-box" style={{ background: "rgba(251,146,60,0.18)" }}>🧠</div>
              <h3>{t("why_card3_title")}</h3>
              <p>{t("why_card3_desc")}</p>
              <span className="why-pill why-pill-outline">{t("why_card3_pill")}</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
