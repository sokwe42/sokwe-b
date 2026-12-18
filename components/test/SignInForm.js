"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { signIn } from "next-auth/react";

// Sign-in box used on /account and at the end of the test: Google, or a link by email.
export default function SignInForm({ redirectTo, title }) {
  const t = useTranslations("test");
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");

  const emailLink = async (e) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await signIn("resend", { email, redirectTo, redirect: false });
      setState(res?.error ? "error" : "sent");
    } catch {
      setState("error");
    }
  };

  return (
    <form className="tq-signin" onSubmit={emailLink}>
      {title && <h2>{title}</h2>}
      <button type="button" className="tq-google" onClick={() => signIn("google", { redirectTo })}>
        {/* Google's "G" mark goes here once the official file is added (see the handoff notes). */}
        <span className="tq-g" aria-hidden="true">G</span>
        {t("google")}
      </button>
      <div className="tq-or"><span />{t("or")}<span /></div>
      <label className="tq-field">
        {t("email_label")}
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <button type="submit" className="br-btn tq-submit" disabled={state === "sending"}>
        {state === "sending" ? t("email_sending") : t("email_cta")}
      </button>
      {state === "sent" && <p className="tq-msg" role="status">{t("email_sent", { email })}</p>}
      {state === "error" && <p className="tq-msg tq-msg-error" role="alert">{t("email_error")}</p>}
      <p className="tq-fine">{t("gate_note")}</p>
    </form>
  );
}
