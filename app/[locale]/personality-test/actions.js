"use server";

import { getTranslations } from "next-intl/server";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { testResults } from "@/lib/db/schema";
import { COLOURS, isComplete, score, totalsFor } from "@/lib/personality";
import { escapeHtml, sendEmail } from "@/lib/email";
import { routing } from "@/i18n/routing";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sokwe-b.com").replace(/\/$/, "");

// Saves a finished test for the signed-in user and emails them a copy.
// Scores are always recomputed here from the 40 answers.
export async function saveResult(answers, locale) {
  const session = await auth();
  if (!session?.user?.id) return { ok: false, error: "signed_out" };
  if (!Array.isArray(answers) || !isComplete(answers)) return { ok: false, error: "invalid" };

  const lang = routing.locales.includes(locale) ? locale : routing.defaultLocale;
  const totals = totalsFor(answers);

  try {
    await getDb().insert(testResults).values({
      userId: session.user.id,
      answers,
      red: totals.r,
      yellow: totals.y,
      green: totals.g,
      blue: totals.b,
    });
  } catch (err) {
    console.error("Saving test result failed:", err);
    return { ok: false, error: "save_failed" };
  }

  // The result is saved either way; a failed email shouldn't block the results page.
  if (session.user.email) {
    try {
      await sendResultsEmail(session.user.email, totals, lang);
    } catch (err) {
      console.error("Results email failed:", err);
    }
  }

  return { ok: true };
}

async function sendResultsEmail(to, totals, locale) {
  const t = await getTranslations({ locale, namespace: "test" });
  const colours = t.raw("colours");
  const r = score(totals);
  const main = colours[r.main];
  const link = `${SITE_URL}/${locale}/personality-test`;
  const scores = COLOURS.map((c) => `${colours[c].name}: ${totals[c]} / 50`);

  const text = [
    t("email_hello"),
    "",
    `${t("email_totals")}:`,
    ...scores,
    "",
    t("email_main", { name: main.name, role: main.role }),
    main.about,
    "",
    `${t("email_tips")}:`,
    ...main.tips.map((tip) => `- ${tip}`),
    "",
    `${t("email_link")}: ${link}`,
    "",
    t("email_footer"),
  ].join("\n");

  const e = escapeHtml;
  const html = `<!doctype html><html><body style="margin:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;color:#0f172a">
<div style="max-width:560px;margin:0 auto;padding:32px 20px">
<p style="font-size:16px;line-height:1.6">${e(t("email_hello"))}</p>
<h2 style="font-size:18px;color:#1e3a8a;margin:24px 0 8px">${e(t("email_totals"))}</h2>
<ul style="font-size:16px;line-height:1.8;padding-left:20px;margin:0">${scores.map((s) => `<li>${e(s)}</li>`).join("")}</ul>
<h2 style="font-size:18px;color:#1e3a8a;margin:24px 0 8px">${e(t("email_main", { name: main.name, role: main.role }))}</h2>
<p style="font-size:16px;line-height:1.6;margin:0">${e(main.about)}</p>
<h2 style="font-size:18px;color:#1e3a8a;margin:24px 0 8px">${e(t("email_tips"))}</h2>
<ul style="font-size:16px;line-height:1.8;padding-left:20px;margin:0">${main.tips.map((tip) => `<li>${e(tip)}</li>`).join("")}</ul>
<p style="margin:28px 0"><a href="${e(link)}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 22px;border-radius:10px">${e(t("email_link"))}</a></p>
<p style="font-size:13px;line-height:1.6;color:#64748b">${e(t("email_footer"))}</p>
</div></body></html>`;

  await sendEmail({ to, subject: t("email_subject"), html, text });
}
