import { notFound } from "next/navigation";

import { redirect } from "@/i18n/navigation";
import { bridgeFonts } from "@/lib/fonts.js";
import { ACCOUNTS, FORMS, RESULTS, getAdminSession, loadTable, tabCounts } from "@/lib/admin";
import { getSession } from "@/lib/session";

import "@/app/resources.css";
import "@/app/admin.css";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

const TABS = [...FORMS, ACCOUNTS, RESULTS];

// Internal page for the Sokwe-b team, so it stays in English.
// Access: the addresses in ADMIN_EMAILS (see lib/admin.ts).
export default async function AdminPage({ params, searchParams }) {
  const { locale } = await params;
  const { tab: tabParam, q: qParam } = await searchParams;

  if (!(await getSession())) redirect({ href: "/account", locale });
  const session = await getAdminSession();
  // Anyone else gets the normal "not found" page, so the page's existence isn't advertised.
  if (!session) notFound();

  const tab = TABS.includes(tabParam) ? tabParam : TABS[0];
  const q = (qParam ?? "").slice(0, 200);
  const [counts, table] = await Promise.all([tabCounts(), loadTable(tab, q)]);
  const exportHref = `/api/admin/export?${new URLSearchParams({ tab, ...(q ? { q } : {}) })}`;

  return (
    <main className={`br ad ${bridgeFonts}`}>
      <header className="ad-head">
        <div>
          <p className="ad-kicker">Sokwe-b admin</p>
          <h1>All saved data</h1>
        </div>
        <p className="ad-who">Signed in as {session.user.email}</p>
      </header>

      <div className="ad-body">
        <nav className="ad-tabs" aria-label="Tables">
          {TABS.map((t) => (
            <a key={t} href={`?${new URLSearchParams({ tab: t })}`} aria-current={t === tab ? "page" : undefined}>
              {t} <span>{counts[t] ?? 0}</span>
            </a>
          ))}
        </nav>

        <section className="ad-panel">
          <div className="ad-tools">
            <h2>{tab}</h2>
            <form className="ad-search" role="search">
              <input type="hidden" name="tab" value={tab} />
              <input type="search" name="q" defaultValue={q} placeholder="Search names and emails" aria-label="Search names and emails" />
              <button type="submit">Search</button>
            </form>
            <a className="br-btn ad-csv" href={exportHref}>Download CSV</a>
          </div>

          <p className="ad-note">
            {q ? `${table.rows.length} matching “${q}”. ` : `${table.rows.length} rows. `}
            Newest first. The CSV opens in Excel or Google Sheets.
          </p>

          {table.rows.length === 0 ? (
            <p className="ad-empty">Nothing saved here yet.</p>
          ) : (
            <div className="ad-scroll" tabIndex={0} role="region" aria-label={`${tab} table`}>
              <table>
                <thead>
                  <tr>{table.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
                </thead>
                <tbody>
                  {table.rows.map((row, i) => (
                    <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
