import { count, desc, eq, ilike, or, sql } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { accounts, formSubmissions, testResults, users } from "@/lib/db/schema";
import { getSession } from "@/lib/session";
import { score } from "@/lib/personality";

// Who can open /admin: a comma-separated list of email addresses in ADMIN_EMAILS.
// Each person signs in with their own Google account or email link.
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  return Boolean(email) && adminEmails().includes(email!.toLowerCase());
}

// Returns the signed-in admin's session, or null for anyone else.
export async function getAdminSession() {
  const session = await getSession();
  return isAdminEmail(session?.user?.email) ? session : null;
}

// Tables shown on /admin. Forms are listed by the name their API route saves under.
export const FORMS = ["Mailing List", "Business Inquiries", "Career Guidance", "Job Applications", "Bulk Orders"];
export const ACCOUNTS = "Accounts";
export const RESULTS = "Test results";

export interface Table {
  columns: string[];
  rows: (string | number)[][];
}

const ROW_LIMIT = 5000;
const COLOUR_NAMES = { r: "Red", y: "Yellow", g: "Green", b: "Blue" } as const;

const when = (d: Date) => d.toISOString().replace("T", " ").slice(0, 16);

export async function tabCounts(): Promise<Record<string, number>> {
  const db = getDb();
  const [forms, [userCount], [resultCount]] = await Promise.all([
    db.select({ form: formSubmissions.form, n: count() }).from(formSubmissions).groupBy(formSubmissions.form),
    db.select({ n: count() }).from(users),
    db.select({ n: count() }).from(testResults),
  ]);

  const counts: Record<string, number> = {};
  for (const f of forms) counts[f.form] = f.n;
  counts[ACCOUNTS] = userCount.n;
  counts[RESULTS] = resultCount.n;
  return counts;
}

// One tab's rows, newest first. `q` searches names and email addresses.
export async function loadTable(tab: string, q = ""): Promise<Table> {
  const db = getDb();
  const like = q ? `%${q}%` : null;

  if (tab === ACCOUNTS) {
    const rows = await db
      .select({
        name: users.name,
        email: users.email,
        createdAt: users.createdAt,
        emailVerified: users.emailVerified,
        methods: sql<string>`coalesce(string_agg(distinct ${accounts.provider}, ', '), '')`,
        tests: sql<number>`(select count(*) from ${testResults} where ${testResults.userId} = ${users.id})::int`,
      })
      .from(users)
      .leftJoin(accounts, eq(accounts.userId, users.id))
      .where(like ? or(ilike(users.name, like), ilike(users.email, like)) : undefined)
      .groupBy(users.id)
      .orderBy(desc(users.createdAt))
      .limit(ROW_LIMIT);

    return {
      columns: ["Joined", "Name", "Email", "Signs in with", "Tests taken"],
      rows: rows.map((r) => [
        when(r.createdAt),
        r.name ?? "",
        r.email ?? "",
        // Email-link sign-ins leave no account row, only a verified email.
        [r.methods, r.emailVerified ? "email link" : ""].filter(Boolean).join(", "),
        r.tests,
      ]),
    };
  }

  if (tab === RESULTS) {
    const rows = await db
      .select({ result: testResults, name: users.name, email: users.email })
      .from(testResults)
      .innerJoin(users, eq(users.id, testResults.userId))
      .where(like ? or(ilike(users.name, like), ilike(users.email, like)) : undefined)
      .orderBy(desc(testResults.createdAt))
      .limit(ROW_LIMIT);

    return {
      columns: ["Taken", "Name", "Email", "Main colour", "Red", "Yellow", "Green", "Blue", "Answers (1 to 40)"],
      rows: rows.map(({ result: r, name, email }) => {
        const main = score({ r: r.red, y: r.yellow, g: r.green, b: r.blue }).main;
        return [when(r.createdAt), name ?? "", email ?? "", COLOUR_NAMES[main], r.red, r.yellow, r.green, r.blue, r.answers.join(" ")];
      }),
    };
  }

  const rows = await db
    .select()
    .from(formSubmissions)
    .where(
      like
        ? sql`${formSubmissions.form} = ${tab} and (${ilike(formSubmissions.name, like)} or ${ilike(formSubmissions.email, like)})`
        : eq(formSubmissions.form, tab)
    )
    .orderBy(desc(formSubmissions.createdAt))
    .limit(ROW_LIMIT);

  // Forms change over time, so the columns are every field any row has, in the
  // order they first appear.
  const fields: string[] = [];
  for (const r of rows) for (const k of Object.keys(r.data)) if (!fields.includes(k)) fields.push(k);

  return {
    columns: ["Sent", ...fields.map(label)],
    rows: rows.map((r) => [when(r.createdAt), ...fields.map((k) => String(r.data[k] ?? ""))]),
  };
}

function label(field: string): string {
  const s = field.replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// Excel and Google Sheets run a cell starting with = + - @ as a formula, so a
// form answer like "=HYPERLINK(...)" could do harm when opened. Prefix those.
function csvCell(value: string | number): string {
  let s = String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(table: Table): string {
  const lines = [table.columns, ...table.rows].map((row) => row.map(csvCell).join(","));
  // The byte-order mark makes Excel read the file as UTF-8, so names keep their accents.
  return "﻿" + lines.join("\r\n") + "\r\n";
}
