import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import WaitlistForm from "@/components/WaitlistForm.js";

import { book } from "@/lib/book";

import { bridgeFonts } from "@/lib/fonts.js";

import "@/app/bridge.css";

const whyIcons = [
  <svg key="video" viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="10" width="36" height="24" rx="3" /><path d="M20 17 l9 5 l-9 5 z M16 40 h16" /></svg>,
  <svg key="bridge" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 38 Q 24 8 40 38" /><path d="M8 38 h32 M16 38 v-9 M24 38 v-13 M32 38 v-9" /></svg>,
  <svg key="sheet" viewBox="0 0 48 48" aria-hidden="true"><path d="M12 8 h20 l6 6 v26 h-26 z" /><path d="M18 20 h14 M18 26 h14 M18 32 h8" /></svg>,
];

const moreLinks = ["/ai-coaching", "/career-guidance", "/for-businesses"];

const strong = (chunks) => <strong>{chunks}</strong>;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return {
    title: t("meta_title"),
    description: t("meta_desc"),
  };
}

export default async function Home() {
  const t = await getTranslations("home");

  const facts = t.raw("facts");
  const why = t.raw("why");
  const spans = t.raw("spans");
  const appPoints = t.raw("app_points");
  const more = t.raw("more");

  return (
    <>
      <Navbar />

      <main className={`bh ${bridgeFonts}`}>
        {/* HERO */}
        <section className="bh-hero">
          <div className="bh-wrap bh-hero-grid">
            <div className="bh-hero-copy">
              <div className="bh-hero-top">
                <p className="bh-eyebrow"><span className="bh-dot" />{t("eyebrow")}</p>
                <a className="bh-soon" href="#app">{t("app_soon")}</a>
              </div>
              {/* Course name is a brand, so it stays in English in every locale */}
              <h1 className="bh-title" dir="ltr">
                The{" "}
                <span className="bh-scribble">
                  Bridge
                  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 16 C 70 4, 150 22, 296 8" />
                  </svg>
                </span>
              </h1>
              <p className="bh-lede">{t("lede")}</p>
              <div className="bh-actions">
                <a className="bh-btn bh-btn-primary" href="#course-map">{t("cta_map")}</a>
                <a className="bh-btn bh-btn-ghost" href="#notify">{t("cta_waitlist")}</a>
              </div>
              <ul className="bh-facts" aria-label={t("facts_label")}>
                {facts.map((fact) => (
                  <li key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></li>
                ))}
              </ul>
            </div>

            <figure className="bh-board" aria-label={t("board_label")}>
              <div className="bh-board-frame">
                <span className="bh-board-tag">L1 · M1</span>
                <svg className="bh-sketch" viewBox="0 0 420 300" aria-hidden="true">
                  {/* bridge */}
                  <path className="d d1" d="M20 220 H400" />
                  <path className="d d2" d="M40 220 Q 210 70 380 220" />
                  <path className="d d3" d="M80 220 V 168 M120 220 V 137 M160 220 V 118 M210 220 V 112 M260 220 V 118 M300 220 V 137 M340 220 V 168" />
                  <path className="d d4" d="M20 240 q 20 -8 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0" />
                  {/* labels on the far bank */}
                  <path className="d d5" d="M340 60 h52 v30 h-52 z M348 70 h36 M348 80 h24" />
                  <circle className="d d5" cx="300" cy="46" r="14" />
                  <path className="d d5" d="M294 46 l5 5 l9 -11" />
                  {/* host */}
                  <circle className="d d6" cx="92" cy="74" r="22" />
                  <path className="d d6" d="M72 66 q 20 -26 42 -2" />
                  <circle className="d d7" cx="84" cy="76" r="6" />
                  <circle className="d d7" cx="100" cy="76" r="6" />
                  <path className="d d7" d="M90 76 h4 M86 88 q 6 5 12 0" />
                  <path className="d d6" d="M92 96 v14 M66 150 q 2 -38 26 -40 q 24 2 26 40 M70 150 h44" />
                  <path className="d d8" d="M114 122 l 44 -30" />
                  <path className="d d8" d="M158 92 l 6 -4" />
                </svg>
                <figcaption className="bh-note">{t("board_note")}</figcaption>
              </div>
            </figure>
          </div>
        </section>

        {/* WHAT IT IS */}
        <section className="bh-why">
          <div className="bh-wrap bh-why-grid">
            {why.map((item, i) => (
              <article className="bh-why-item" key={item.title}>
                {whyIcons[i]}
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* COURSE MAP */}
        <section className="bh-map" id="course-map">
          <div className="bh-wrap">
            <div className="bh-head">
              <p className="bh-kicker">{t("map_kicker")}</p>
              <h2>{t("map_title")}</h2>
              <p>{t("map_desc")}</p>
            </div>

            <ol className="bh-spans">
              {spans.map((span, i) => (
                <li className="bh-span" key={span.title}>
                  <span className="bh-span-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{span.title}</h3>
                  <p>{span.desc}</p>
                </li>
              ))}
            </ol>

            <div className="bh-status" aria-label={t("status_label")}>
              <div className="bh-status-row">
                <span className="bh-pill bh-pill-done">{t("status_ready")}</span>
                <p>{t.rich("status_written", { strong })}</p>
              </div>
              <div className="bh-status-row">
                <span className="bh-pill bh-pill-live">{t("status_live")}</span>
                <p>{t.rich("status_videos", { strong })}</p>
              </div>
              <div className="bh-status-row">
                <span className="bh-pill bh-pill-soon">{t("status_soon")}</span>
                <p>
                  {t.rich("status_app", { strong })}{" "}
                  <a className="bh-inline" href="#notify">{t("status_app_link")}</a>
                </p>
              </div>
              <div className="bh-status-row">
                <span className="bh-pill bh-pill-done">{t("status_out")}</span>
                <p>
                  {t.rich("status_book", { strong })}{" "}
                  <Link className="bh-inline" href="/the-bridge-book">{t("status_book_link")}</Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* THE BOOK: same cover file as the book page */}
        <section className="bh-book" id="book">
          <div className="bh-wrap bh-book-grid">
            <Link className="bh-book-cover" href="/the-bridge-book" tabIndex={-1} aria-hidden="true">
              <Image src={book.cover.src} width={book.cover.width} height={book.cover.height} alt="" sizes="(max-width: 760px) 200px, 260px" />
            </Link>
            <div className="bh-book-copy">
              <p className="bh-kicker">{t("book_kicker")}</p>
              <h2>{t("book_title")}</h2>
              <p>{t("book_desc")}</p>
              <Link className="bh-btn bh-btn-primary" href="/the-bridge-book">{t("book_cta")}</Link>
            </div>
          </div>
        </section>

        {/* APP */}
        <section className="bh-app" id="app">
          <div className="bh-wrap bh-app-grid">
            <div className="bh-app-copy">
              <span className="bh-badge">{t("app_badge")}</span>
              <h2>{t("app_title")}</h2>
              <p>{t("app_desc")}</p>
              <ul className="bh-app-list">
                {appPoints.map((point) => (
                  <li key={point}><span aria-hidden="true">▸</span>{point}</li>
                ))}
              </ul>
              <a className="bh-btn bh-btn-primary" href="#notify">{t("app_cta")}</a>
              <p className="bh-app-note">{t("app_note")}</p>
            </div>

            <div className="bh-phone" role="img" aria-label={t("phone_label")}>
              <div className="bh-phone-body">
                <div className="bh-phone-notch" />
                <div className="bh-screen">
                  <p className="bh-scr-hi">{t("phone_hi")}</p>
                  <p className="bh-scr-title">The Bridge</p>
                  <div className="bh-scr-progress"><span style={{ width: "28%" }} /></div>
                  <p className="bh-scr-sub">{t("phone_progress")}</p>
                  <div className="bh-scr-card bh-scr-now">
                    <div className="bh-scr-play">▶</div>
                    <div><strong>{t("phone_continue")}</strong><span>{t("phone_continue_meta")}</span></div>
                  </div>
                  <div className="bh-scr-card">
                    <i className="ok">✓</i>
                    <div><strong>{t("phone_lesson1")}</strong><span>{t("phone_completed")}</span></div>
                  </div>
                  <div className="bh-scr-card">
                    <i>3</i>
                    <div><strong>{t("phone_lesson3")}</strong><span>{t("phone_next")}</span></div>
                  </div>
                  <div className="bh-scr-card bh-scr-dim">
                    <i>Q</i>
                    <div><strong>{t("phone_quiz")}</strong><span>{t("phone_quiz_meta")}</span></div>
                  </div>
                </div>
              </div>
              <span className="bh-phone-tag">{t("phone_tag")}</span>
            </div>
          </div>
        </section>

        {/* HOST */}
        <section className="bh-host">
          <div className="bh-wrap bh-host-grid">
            <div className="bh-host-art" aria-hidden="true">
              <svg viewBox="0 0 220 220">
                <circle cx="110" cy="110" r="100" className="ring" />
                <circle cx="110" cy="82" r="34" className="ln" />
                <path className="ln" d="M78 70 q 32 -40 64 -2" />
                <circle cx="97" cy="86" r="9" className="ln" />
                <circle cx="123" cy="86" r="9" className="ln" />
                <path className="ln" d="M106 86 h8 M100 104 q 10 8 20 0" />
                <path className="ln" d="M110 116 v14 M62 196 q 4 -64 48 -66 q 44 2 48 66" />
              </svg>
            </div>
            <div className="bh-host-copy">
              <p className="bh-kicker">{t("host_kicker")}</p>
              <h2>{t("host_title")}</h2>
              <p>{t.rich("host_bio", { strong })}</p>
              <p className="bh-hand">{t("host_hand")}</p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bh-more">
          <div className="bh-wrap">
            <div className="bh-head bh-head-left">
              <p className="bh-kicker">{t("more_kicker")}</p>
              <h2>{t("more_title")}</h2>
            </div>
            <div className="bh-more-grid">
              {more.map((card, i) => (
                <Link className="bh-card" href={moreLinks[i]} key={moreLinks[i]}>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  <span className="bh-arrow">{card.cta}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* NOTIFY */}
        <section className="bh-notify" id="notify">
          <div className="bh-wrap bh-notify-grid">
            <div>
              <span className="bh-badge bh-badge-dark">{t("app_soon")}</span>
              <h2>{t("notify_title")}</h2>
              <p>{t("notify_desc")}</p>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
