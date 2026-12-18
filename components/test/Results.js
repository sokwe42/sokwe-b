import { useTranslations } from "next-intl";
import { COLOURS, levelFor, score } from "@/lib/personality";

const strong = (chunks) => <strong>{chunks}</strong>;

// Shown after sign-in. `totals` comes from the saved row, never from the browser.
export default function Results({ totals, emailedTo }) {
  const t = useTranslations("test");
  const colours = t.raw("colours");
  const r = score(totals);
  const main = colours[r.main];
  const sign = (v) => (v > 0 ? `+${v}` : `${v}`);

  // Dot position as a percentage of the map: focus left to right, pace bottom to top.
  const dotLeft = `${50 + r.dot.x * 47}%`;
  const dotTop = `${50 - r.dot.y * 47}%`;

  return (
    <div className="br-wrap tr">
      {emailedTo && (
        <p className="tr-emailed" role="status">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 12l5 5L20 6" /></svg>
          <span>{t.rich("emailed", { email: emailedTo, strong })}</span>
        </p>
      )}

      <div className="tr-row">
        <section className={`tr-main tr-c-${r.main}`}>
          <p className="tr-label">{t("main_label")}</p>
          <h2>{main.name}</h2>
          <p className="tr-role">{t("role_line", { role: main.role })}</p>
          <p className="tr-about">{main.about}</p>
          <div className="tr-facts">
            <div><p className="tr-fact-label">{t("drive_label")}</p><p>{main.drive}</p></div>
            <div><p className="tr-fact-label">{t("question_label")}</p><p>“{main.question}”</p></div>
          </div>
        </section>

        <section className="tr-box tr-scores">
          <h3>{t("scores_title")}</h3>
          {COLOURS.map((c) => (
            <div key={c} className="tr-bar">
              <div className="tr-bar-text">
                <span>{colours[c].name}</span>
                <span>{t("score_line", { total: totals[c], level: t(`levels.${levelFor(totals[c])}`) })}</span>
              </div>
              <div className="tr-track"><div className={`tr-fill tr-bg-${c}`} style={{ width: `${(totals[c] / 50) * 100}%` }} /></div>
            </div>
          ))}
          <p className="tr-small">
            {t(`shape.${r.shape}`)}{r.opposites && ` ${t("opposites")}`}
          </p>
        </section>
      </div>

      <div className="tr-row">
        <section className="tr-map-wrap">
          <h3>{t("map_title")}</h3>
          <div className="tr-map" role="img" aria-label={t("map_label", { pace: sign(r.pace), focus: sign(r.focus) })}>
            <span className="tr-q tr-q-r">{colours.r.name}</span>
            <span className="tr-q tr-q-y">{colours.y.name}</span>
            <span className="tr-q tr-q-b">{colours.b.name}</span>
            <span className="tr-q tr-q-g">{colours.g.name}</span>
            <span className="tr-dot" style={{ left: dotLeft, top: dotTop }} />
          </div>
          <div className="tr-axis"><span>{t("map_task")}</span><span>{t("map_people")}</span></div>
          <p className="tr-small">{t("map_line", { pace: sign(r.pace), focus: sign(r.focus) })}</p>
        </section>

        <div className="tr-cards">
          <section className="tr-box">
            <p className="tr-label">{t("second_label")}</p>
            <h4 className={`tr-ink-${r.second}`}>{colours[r.second].name}</h4>
            <p>{t("second_lead")} {colours[r.second].short}</p>
          </section>
          <section className="tr-box">
            <p className="tr-label">{t("stretch_label")}</p>
            <h4 className={`tr-ink-${r.stretch}`}>{colours[r.stretch].name}</h4>
            <p>{t("stretch_desc")}</p>
          </section>
          <section className="tr-tips">
            <h4>{t("tips_title", { name: main.name })}</h4>
            <ul>{main.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
          </section>
        </div>
      </div>

      <p className="tr-disclaimer">{t("disclaimer")}</p>
    </div>
  );
}
