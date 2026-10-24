"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import { courses } from "@/app/data/courses.js";
import "@/app/explore-courses/explore.css";

const categories = [
  "All Courses","Accounting & Finance","Office & Productivity","Development",
  "Agriculture","Environment","Technology","Business","Marketing","Engineering",
  "Design","Cybersecurity","Education","Health","Media","Hospitality",
  "Communication","Leadership","Legal","Lifestyle",
];

function ExploreCoursesContent() {
  const t = useTranslations("explore");
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [sortBy, setSortBy] = useState("Popular");
  const catalogueRef = useRef(null);

  const heroChips = [
    { label: `🤖 ${t("chip1")}`, category: "Technology" },
    { label: `📈 ${t("chip2")}`, category: "Business" },
    { label: `🔧 ${t("chip3")}`, category: "Engineering" },
    { label: `🎨 ${t("chip4")}`, category: "Design" },
    { label: `📊 ${t("chip5")}`, category: "Accounting & Finance" },
    { label: `💼 ${t("chip6")}`, category: "Education" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleChipClick = (category) => {
    setActiveCategory(category);
    catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    // Pre-existing pattern, unrelated to this change: syncs local search
    // state from the ?search= URL param set by the navbar search box.
    const querySearch = searchParams.get("search");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (querySearch) setSearchTerm(querySearch);
  }, [searchParams]);

  let filteredCourses = courses.filter((course) => {
    const search = searchTerm.toLowerCase();
    const matchesSearch =
      course.title?.toLowerCase().includes(search) ||
      course.originalTitle?.toLowerCase().includes(search) ||
      course.category?.toLowerCase().includes(search) ||
      course.displayCategory?.toLowerCase().includes(search) ||
      course.subcategory?.toLowerCase().includes(search) ||
      course.level?.toLowerCase().includes(search) ||
      course.tag?.toLowerCase().includes(search);
    const matchesCategory = activeCategory === "All Courses" || course.displayCategory === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (sortBy === "Highest rated") filteredCourses = [...filteredCourses].sort((a, b) => Number(b.rating) - Number(a.rating));
  if (sortBy === "Newest") filteredCourses = [...filteredCourses].sort((a, b) => { if (a.tag === "New") return -1; if (b.tag === "New") return 1; return 0; });
  if (sortBy === "Beginner friendly") filteredCourses = [...filteredCourses].sort((a, b) => { if (a.level === "Beginner" && b.level !== "Beginner") return -1; if (a.level !== "Beginner" && b.level === "Beginner") return 1; return 0; });

  const learnPoints = [
    { title: t("learn1_title"), desc: t("learn1_desc") },
    { title: t("learn2_title"), desc: t("learn2_desc") },
    { title: t("learn3_title"), desc: t("learn3_desc") },
    { title: t("learn4_title"), desc: t("learn4_desc") },
  ];

  return (
    <>
      <Navbar />
      <main className="explore-page">
        <section className="explore-hero-combined">
          <div className="flagship-course-inner">
            <div className="fc-left">
              <div className="fc-badges">
                <span className="fc-badge-featured">⭐ {t("featured_badge")}</span>
                <span className="fc-badge-new">{t("featured_new")}</span>
              </div>
              <h2>{t("featured_title")}</h2>
              <p>{t("featured_desc")}</p>
              <div className="fc-stats">
                <div className="fc-stat"><strong>{t("stat1_val")}</strong><span>{t("stat1_label")}</span></div>
                <div className="fc-stat-divider" />
                <div className="fc-stat"><strong>{t("stat2_val")}</strong><span>{t("stat2_label")}</span></div>
                <div className="fc-stat-divider" />
                <div className="fc-stat"><strong>⭐ 4.9</strong><span>{t("stat3_label")}</span></div>
                <div className="fc-stat-divider" />
                <div className="fc-stat"><strong>{t("stat4_val")}</strong><span>{t("stat4_label")}</span></div>
              </div>
              <div className="fc-actions">
                <button type="button" className="fc-btn-primary">{t("start_learning")}</button>
                <button type="button" className="fc-btn-outline">{t("view_outline")}</button>
              </div>
            </div>
            <div className="fc-right">
              <div className="fc-card-label">{t("learn_title")}</div>
              {learnPoints.map((pt) => (
                <div className="fc-point" key={pt.title}>
                  <span className="fc-check">✓</span>
                  <div><strong>{pt.title}</strong><p>{pt.desc}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-search-bar">
            <form className="flagship-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder={t("search_placeholder")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit">{t("search_btn")}</button>
            </form>
            <div className="flagship-chips">
              {heroChips.map((chip) => (
                <button
                  key={chip.category}
                  type="button"
                  className={`flagship-chip${activeCategory === chip.category ? " chip-active" : ""}`}
                  onClick={() => handleChipClick(chip.category)}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="catalogue-section" ref={catalogueRef}>
          <div className="catalogue-header">
            <div className="catalogue-header-left">
              <span>{t("catalogue_badge")}</span>
              <h2>{t("catalogue_title")}</h2>
              <p>{t("catalogue_desc")}</p>
            </div>
            <div className="catalogue-header-right">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="catalogue-sort">
                <option value="Popular">{t("sort_popular")}</option>
                <option value="Newest">{t("sort_newest")}</option>
                <option value="Highest rated">{t("sort_highest")}</option>
                <option value="Beginner friendly">{t("sort_beginner")}</option>
              </select>
            </div>
          </div>

          <section className="courses-layout">
            <aside className="filter-sidebar">
              <h3>{t("categories")}</h3>
              <select className="category-dropdown" value={activeCategory} onChange={(e) => setActiveCategory(e.target.value)}>
                {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <div className="filter-list">
                {categories.filter((cat) => cat !== "All Courses").slice(0, 4).map((cat) => (
                  <button type="button" key={cat} className={activeCategory === cat ? "active-filter" : ""} onClick={() => setActiveCategory(cat)}>
                    {cat}
                  </button>
                ))}
              </div>
            </aside>

            <section className="courses-main">
              <div className="courses-header">
                <p className="courses-count">
                  <strong>{filteredCourses.length}</strong>{" "}
                  {filteredCourses.length === 1 ? t("course_found") : t("courses_found")}
                </p>
              </div>
              <div className="courses-grid">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course) => (
                    <article className="course-card" key={course.id}>
                      <div className="course-top">
                        <span className="course-tag">{course.tag}</span>
                        <span className="course-rating">⭐ {course.rating}</span>
                      </div>
                      <div className="course-icon">📘</div>
                      <p className="course-category">{course.displayCategory}</p>
                      <h3>{course.title}</h3>
                      <div className="course-meta">
                        <span>{course.level}</span>
                        <span>{course.duration}</span>
                        <span>{course.subcategory}</span>
                      </div>
                      <button type="button">{t("view_course")}</button>
                    </article>
                  ))
                ) : (
                  <div className="empty-state">
                    <h3>{t("no_courses_title")}</h3>
                    <p>{t("no_courses_desc")}</p>
                  </div>
                )}
              </div>
            </section>
          </section>
        </div>

        <section className="course-closing">
          <span>{t("closing_badge")}</span>
          <h2>{t("closing_title")}</h2>
          <p>{t("closing_desc")}</p>
          <div className="closing-buttons">
            <Link href="/career-guidance" className="primary-btn">{t("career_btn")}</Link>
            <Link href="/ai-coaching" className="outline-btn">{t("ai_btn")}</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default function ExploreCoursesClient() {
  return (
    <Suspense fallback={<div>Loading courses...</div>}>
      <ExploreCoursesContent />
    </Suspense>
  );
}
