import { Resend } from "resend";

let client: Resend | undefined;

// Uses the same key as the sign-in links. Created on first use so builds
// don't need the key.
function getClient(): Resend {
  if (!client) {
    const key = process.env.AUTH_RESEND_KEY;
    if (!key) throw new Error("AUTH_RESEND_KEY is not set");
    client = new Resend(key);
  }
  return client;
}

export async function sendEmail({ to, subject, html, text }: { to: string; subject: string; html: string; text: string }) {
  const { error } = await getClient().emails.send({
    from: process.env.EMAIL_FROM ?? "Sokwe-b <hello@sokwe-b.com>",
    to,
    subject,
    html,
    text,
  });
  if (error) throw new Error(`Resend send failed: ${error.message}`);
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
