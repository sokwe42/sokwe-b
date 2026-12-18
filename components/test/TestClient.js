"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { STATEMENT_COUNT, isComplete } from "@/lib/personality";
import { saveResult } from "@/app/[locale]/personality-test/actions";
import SignInForm from "@/components/test/SignInForm.js";

const STORAGE_KEY = "sokwe-b:personality-test:v1";
const empty = () => Array(STATEMENT_COUNT).fill(0);

// Storage can be missing or throw (private windows, blocked site data), so every
// read and write is wrapped and the test still works without it.
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved && Array.isArray(saved.answers) && saved.answers.length === STATEMENT_COUNT) return saved;
  } catch {}
  return null;
}
function store(answers, i) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, i })); } catch {}
}
function clear() {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
}

// `signedIn`: skip the gate and save straight away.
// `saveOnLoad`: we just came back from sign-in, so save what is on this device.
export default function TestClient({ signedIn, saveOnLoad }) {
  const t = useTranslations("test");
  const tr = useTranslations("resources");
  const locale = useLocale();
  const router = useRouter();
  const statements = t.raw("statements");
  const labels = t.raw("labels");
  const quad = t.raw("quad");
  const steps = t.raw("steps");
  const colours = t.raw("colours");

  const [screen, setScreen] = useState("intro");
  const [answers, setAnswers] = useState(empty);
  const [i, setI] = useState(0);
  const [resumeAt, setResumeAt] = useState(null);
  const [saveState, setSaveState] = useState("idle");
  const headingRef = useRef(null);

  const save = async (list) => {
    setScreen("saving");
    setSaveState("saving");
    const res = await saveResult(list, locale);
    if (res.ok) {
      clear();
      router.replace("/personality-test?saved=1");
      router.refresh();
    } else {
      setSaveState("error");
    }
  };

  // Restores answers kept in localStorage. This has to run after hydration,
  // because the server can't see the browser's storage, so setting state here
  // is intended and runs once.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const saved = load();
    if (saveOnLoad) {
      if (saved && isComplete(saved.answers)) save(saved.answers);
      // Signed in on a device without the answers: show their last result, or the intro.
      else router.replace("/personality-test");
      return;
    }
    if (saved && isComplete(saved.answers)) {
      // A finished test is only kept until it is saved, so this one hasn't been yet.
      if (signedIn) save(saved.answers);
      else setScreen("gate");
      return;
    }
    if (saved && saved.answers.some((a) => a > 0)) {
      const at = Math.min(saved.i ?? 0, STATEMENT_COUNT - 1);
      setAnswers(saved.answers);
      setI(at);
      setResumeAt(at + 1);
    }
    // Runs once on load, with the props the server rendered.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Move focus to the new statement so screen readers announce it.
  useEffect(() => {
    if (screen === "quiz" || screen === "gate") headingRef.current?.focus();
  }, [screen, i]);

  const start = () => {
    setScreen("quiz");
    window.scrollTo({ top: 0 });
  };

  const pick = (v) => {
    const next = answers.slice();
    next[i] = v;
    setAnswers(next);
    if (i < STATEMENT_COUNT - 1) {
      store(next, i + 1);
      setI(i + 1);
    } else {
      store(next, i);
      if (signedIn) save(next);
      else setScreen("gate");
    }
  };

  const back = () => {
    if (i > 0) setI(i - 1);
    else setScreen("intro");
  };

  if (screen === "saving") {
    return (
      <section className="tq tq-dark">
        <div className="br-wrap" role="status">
          <h1 className="br-title tq-small-title">{saveState === "error" ? t("save_error") : t("saving")}</h1>
        </div>
      </section>
    );
  }

  if (screen === "gate") {
    return <Gate t={t} locale={locale} headingRef={headingRef} />;
  }

  if (screen === "quiz") {
    const done = answers.filter((a) => a > 0).length;
    return (
      <section className="tq">
        <div className="tq-inner">
          <div className="tq-progress">
            <div className="tq-progress-text">
              <span>{t("progress", { num: i + 1 })}</span>
              <span>{t("answered", { count: done })}</span>
            </div>
            <div className="tq-track" role="progressbar" aria-valuemin={0} aria-valuemax={STATEMENT_COUNT} aria-valuenow={i} aria-label={t("progress", { num: i + 1 })}>
              <div className="tq-fill" style={{ width: `${(i / STATEMENT_COUNT) * 100}%` }} />
            </div>
          </div>

          <div className="tq-card">
            <p className="tq-prompt">{t("prompt")}</p>
            <h2 ref={headingRef} tabIndex={-1} id="tq-statement">{statements[i]}</h2>
            <div className="tq-options" role="radiogroup" aria-labelledby="tq-statement">
              {labels.map((label, k) => {
                const v = k + 1;
                const on = answers[i] === v;
                return (
                  <button key={v} type="button" role="radio" aria-checked={on} className={`tq-option ${on ? "on" : ""}`} onClick={() => pick(v)}>
                    <span className="tq-num">{v}</span>
                    <span className="tq-option-label">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="tq-nav">
            <button type="button" className="tq-back" onClick={back}>{t("back")}</button>
            <span>{t("pick_hint")}</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="br-hero tq-intro">
        <div className="br-wrap tq-intro-grid">
          <div className="tq-intro-copy">
            <p className="br-crumb"><Link href="/resources">{tr("crumb_hub")}</Link> / <span aria-current="page">{t("crumb")}</span></p>
            <div className="br-hero-tags"><span className="br-hand">{t("intro_hand")}</span></div>
            <h1 className="br-title">{t("intro_title")}</h1>
            <p className="br-hero-lede">{t("intro_lede")}</p>
            <div className="br-actions">
              <button type="button" className="br-btn" onClick={start}>
                {resumeAt && resumeAt > 1 ? t("resume", { num: resumeAt }) : t("start")}
              </button>
            </div>
          </div>
          <div className="tq-quads" aria-hidden="true">
            {["r", "y", "b", "g"].map((c) => (
              <div key={c} className={`tq-quad tq-quad-${c}`}>
                <strong>{colours[c].name}</strong>
                <span>{quad[c]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="br-section tq-steps-wrap">
        <div className="br-wrap tq-steps">
          {steps.map((s, k) => (
            <div key={s.title} className="tq-step">
              <span className="tq-step-num">{k + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
          <p className="tq-step-note">{t("intro_note")}</p>
        </div>
      </section>
    </>
  );
}

function Gate({ t, locale, headingRef }) {
  return (
    <section className="tq tq-dark">
      <div className="br-wrap tq-gate">
        <div className="tq-gate-copy">
          <p className="br-hand">{t("gate_hand")}</p>
          <h1 ref={headingRef} tabIndex={-1} className="br-title tq-gate-title">{t("gate_title")}</h1>
          <p className="br-hero-lede">{t("gate_lede")}</p>
          <div className="tq-blur" aria-hidden="true">
            <div className="tr-bg-y" style={{ width: "82%" }} />
            <div className="tr-bg-b" style={{ width: "66%" }} />
            <div className="tr-bg-g" style={{ width: "56%" }} />
            <div className="tr-bg-r" style={{ width: "54%" }} />
          </div>
        </div>
        <SignInForm title={t("gate_form_title")} redirectTo={`/${locale}/personality-test?save=1`} />
      </div>
    </section>
  );
}
