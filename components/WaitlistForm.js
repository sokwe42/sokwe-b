"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import HoneypotField from "@/components/HoneypotField.js";

export default function WaitlistForm() {
  const t = useTranslations("home");
  const [form, setForm] = useState({ name: "", email: "", website: "" });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/mailing-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || t("form_error"));
        setStatus("error");
      } else {
        setStatus("success");
      }
    } catch {
      setErrorMsg(t("form_network"));
      setStatus("error");
    }
  };

  if (status === "success") {
    return <p className="form-success">🎉 {t("form_success")}</p>;
  }

  return (
    <form className="bh-form" onSubmit={handleSubmit}>
      <HoneypotField value={form.website} onChange={handleChange} />
      <label className="sr-only" htmlFor="bh-name">{t("form_name")}</label>
      <input
        id="bh-name"
        type="text"
        name="name"
        placeholder={t("form_name")}
        value={form.name}
        onChange={handleChange}
        required
      />
      <label className="sr-only" htmlFor="bh-email">{t("form_email")}</label>
      <input
        id="bh-email"
        type="email"
        name="email"
        placeholder={t("form_email")}
        value={form.email}
        onChange={handleChange}
        required
      />
      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? t("form_loading") : t("form_submit")}
      </button>
      {status === "error" && <p className="bh-form-error" role="alert">{errorMsg}</p>}
    </form>
  );
}
