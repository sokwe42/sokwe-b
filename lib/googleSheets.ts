import { JWT } from "google-auth-library";

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets"];

function getAuthClient(): JWT {
  return new JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    // Env vars store literal "\n" for newlines inside the PEM key; convert
    // back to real newlines or the key fails to parse.
    key: (process.env.GOOGLE_PRIVATE_KEY ?? "").replace(/\\n/g, "\n"),
    scopes: SCOPES,
  });
}

// Reads every row of a tab, header row included. `revalidateSeconds` caches the
// response so a page can read the sheet without calling Google on every visit.
export async function readRows(sheetTab: string, revalidateSeconds = 3600): Promise<string[][]> {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const range = encodeURIComponent(`${sheetTab}!A:Z`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`;

  const authHeaders = await getAuthClient().getRequestHeaders();

  const res = await fetch(url, {
    headers: authHeaders,
    next: { revalidate: revalidateSeconds },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Google Sheets read failed (${res.status}): ${body}`);
  }

  const data: { values?: string[][] } = await res.json();
  return data.values ?? [];
}

export async function appendRow(sheetTab: string, row: (string | number)[]): Promise<void> {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const range = encodeURIComponent(`${sheetTab}!A:Z`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

  // getRequestHeaders() returns a Headers object. Spreading it into a plain
  // object drops every entry, Authorization included, so copy it instead.
  const headers = new Headers(await getAuthClient().getRequestHeaders());
  headers.set("Content-Type", "application/json");

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ values: [row] }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Google Sheets append failed (${res.status}): ${body}`);
  }
}
