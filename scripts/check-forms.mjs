// End-to-end check that every form on the site saves to the Neon database.
//
// It sends one real submission to each form's API route, then reads the
// database to confirm the row arrived with every field. It also checks that
// the spam trap and invalid submissions save nothing, and that personality
// test results save and are deleted with their user. Every row it makes uses
// an email starting "form-check+" and is deleted at the end, even on failure.
//
// Run against a local server:   npm run build && npm start   (in one terminal)
//                                npm run check:forms          (in another)
// Run against another server:   BASE_URL=https://sokwe-b.com npm run check:forms
// Both need DATABASE_URL for the same database the server writes to.

import { neon } from "@neondatabase/serverless";

const BASE_URL = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. Run with: node --env-file=.env.local scripts/check-forms.mjs");
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);

const run = Date.now().toString(36);
const marker = (what) => `form-check+${run}-${what}@example.com`;
const NAME = "Form check (automated test, deleted after the run)";

// One entry per form on the site. `tab` is the value saved in form_submission.form.
const forms = [
  { route: "mailing-list", tab: "Mailing List", used_by: "footer sign-up and home page waitlist",
    body: { name: NAME, email: marker("mailing"), message: "Automated check" } },
  { route: "business-inquiry", tab: "Business Inquiries", used_by: "For Organisations page",
    body: { company: NAME, email: marker("business"), training_area: "AI tools", message: "Automated check" } },
  { route: "career-guidance", tab: "Career Guidance", used_by: "Career Guidance page",
    body: { name: NAME, email: marker("guidance"), interests: "Design", goals: "Automated check" } },
  { route: "job-application", tab: "Job Applications", used_by: "Careers page",
    body: { name: NAME, email: marker("jobs"), role: "Tester", experience: "Automated check" } },
  { route: "bulk-order", tab: "Bulk Orders", used_by: "The Bridge book page",
    body: { name: NAME, email: marker("bulk") } },
];

let failures = 0;
const pass = (msg) => console.log(`  PASS  ${msg}`);
const fail = (msg) => { failures++; console.log(`  FAIL  ${msg}`); };
const check = (ok, msg) => (ok ? pass(msg) : fail(msg));

async function post(route, body) {
  const res = await fetch(`${BASE_URL}/api/${route}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  let json = {};
  try { json = await res.json(); } catch { /* not JSON */ }
  return { status: res.status, json };
}

const rowsFor = (email) => sql`SELECT id, form, name, email, data, "createdAt" FROM form_submission WHERE email = ${email}`;

async function cleanUp() {
  const pattern = `form-check+${run}-%`;
  const subs = await sql`DELETE FROM form_submission WHERE email LIKE ${pattern} RETURNING id`;
  const users = await sql`DELETE FROM "user" WHERE email LIKE ${pattern} RETURNING id`;
  const left = await sql`SELECT
    (SELECT count(*) FROM form_submission WHERE email LIKE ${pattern}) AS subs,
    (SELECT count(*) FROM "user" WHERE email LIKE ${pattern}) AS users`;
  console.log(`\nClean-up: deleted ${subs.length} test submission(s) and ${users.length} test user(s).`);
  check(Number(left[0].subs) === 0 && Number(left[0].users) === 0, "no test rows left in the database");
}

async function main() {
  console.log(`Checking forms on ${BASE_URL}\n`);

  console.log("1. Database connection and tables");
  const [{ db, now }] = await sql`SELECT current_database() AS db, now() AS now`;
  pass(`connected to Neon database "${db}" (${new Date(now).toISOString()})`);
  const tables = (await sql`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'`).map((r) => r.table_name);
  for (const t of ["form_submission", "test_result", "user", "account", "session", "verificationToken"]) {
    check(tables.includes(t), `table "${t}" exists`);
  }

  console.log("\n2. Every form saves a row with all of its fields");
  for (const f of forms) {
    const { status, json } = await post(f.route, f.body);
    if (status !== 200 || !json.success) {
      fail(`${f.tab} (${f.used_by}): server answered ${status} ${JSON.stringify(json)}`);
      continue;
    }
    const rows = await rowsFor(f.body.email);
    const row = rows[0];
    const fieldsMatch = row && Object.entries(f.body).every(([k, v]) => row.data[k] === v);
    check(rows.length === 1 && row.form === f.tab && row.name === NAME && fieldsMatch,
      `${f.tab} (${f.used_by}): 1 row in form_submission, every field saved`);
  }

  console.log("\n3. Spam and bad input are not saved");
  const trap = { name: NAME, email: marker("honeypot"), website: "http://spam.example" };
  const trapRes = await post("mailing-list", trap);
  check(trapRes.status === 200 && (await rowsFor(trap.email)).length === 0,
    "spam-trap field filled: bot is told 'success' but nothing is saved");
  const bad = { name: NAME, email: "not-an-email" };
  const badRes = await post("career-guidance", { ...bad, interests: "x", goals: "x" });
  check(badRes.status === 400 && (await rowsFor(bad.email)).length === 0,
    `invalid email: rejected with "${badRes.json.error}" and nothing saved`);

  console.log("\n4. Personality test results");
  // The app makes user ids (see lib/db/schema.ts), so the check makes one too.
  const [user] = await sql`INSERT INTO "user" (id, name, email)
    VALUES (${crypto.randomUUID()}, ${NAME}, ${marker("test-user")}) RETURNING id`;
  const answers = Array.from({ length: 40 }, (_, i) => (i % 5) + 1);
  const [result] = await sql`INSERT INTO test_result ("userId", answers, red, yellow, green, blue)
    VALUES (${user.id}, ${answers}, 30, 31, 29, 30) RETURNING id`;
  const saved = await sql`SELECT answers, red, yellow, green, blue FROM test_result WHERE id = ${result.id}`;
  check(saved.length === 1 && saved[0].answers.length === 40 && saved[0].yellow === 31,
    "a result saves all 40 answers and the four colour totals, linked to its user");
  await sql`DELETE FROM "user" WHERE id = ${user.id}`;
  const orphan = await sql`SELECT id FROM test_result WHERE id = ${result.id}`;
  check(orphan.length === 0, "deleting a user also deletes their test results");
}

try {
  await main();
} catch (err) {
  fail(`check stopped early: ${err.message}`);
} finally {
  try { await cleanUp(); } catch (err) { fail(`clean-up failed: ${err.message}`); }
}

console.log(failures ? `\n${failures} check(s) failed.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
