"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import HoneypotField from "@/components/HoneypotField.js";

export default function BulkOrderForm() {
  const t = useTranslations("book");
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
      const res = await fetch("/api/bulk-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || t("bulk_error"));
        setStatus("error");
      } else {
        setStatus("success");
      }
    } catch {
      setErrorMsg(t("bulk_network"));
      setStatus("error");
    }
  };

  if (status === "success") {
    return <p className="bk-bulk bk-bulk-done" role="status">{t("bulk_thanks")}</p>;
  }

  return (
    <form className="bk-bulk" onSubmit={handleSubmit}>
      <HoneypotField value={form.website} onChange={handleChange} />
      <p className="bk-bulk-lead">{t("bulk_lead")}</p>
      <label>
        {t("bulk_name")}
        <input type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        {t("bulk_email")}
        <input type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required />
      </label>
      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? t("bulk_sending") : t("bulk_send")}
      </button>
      {status === "error" && <p className="bk-bulk-error" role="alert">{errorMsg}</p>}
    </form>
  );
}
