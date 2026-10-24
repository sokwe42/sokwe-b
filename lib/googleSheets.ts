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

export async function appendRow(sheetTab: string, row: (string | number)[]): Promise<void> {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const range = encodeURIComponent(`${sheetTab}!A:Z`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

  const authHeaders = await getAuthClient().getRequestHeaders();

  const res = await fetch(url, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify({ values: [row] }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Google Sheets append failed (${res.status}): ${body}`);
  }
}
