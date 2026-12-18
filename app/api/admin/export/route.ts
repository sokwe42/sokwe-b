import { ACCOUNTS, FORMS, RESULTS, getAdminSession, loadTable, toCsv } from "@/lib/admin";

const TABS = [...FORMS, ACCOUNTS, RESULTS];

// GET /api/admin/export?tab=Mailing%20List&q=jo  ->  a CSV download of that tab.
export async function GET(req: Request) {
  if (!(await getAdminSession())) {
    return new Response("Not found", { status: 404 });
  }

  const url = new URL(req.url);
  const tab = url.searchParams.get("tab") ?? "";
  const q = (url.searchParams.get("q") ?? "").slice(0, 200);
  if (!TABS.includes(tab)) {
    return new Response("Unknown tab", { status: 400 });
  }

  const csv = toCsv(await loadTable(tab, q));
  const date = new Date().toISOString().slice(0, 10);
  const file = `sokwe-b-${tab.toLowerCase().replace(/\s+/g, "-")}-${date}.csv`;

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${file}"`,
      "Cache-Control": "no-store",
    },
  });
}
