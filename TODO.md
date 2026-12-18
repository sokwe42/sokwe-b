# Sokwe-b: still to do

Last checked 17 December 2026. Tick items off as you go.

## Before launch (must do)

- [ ] **Deploy before the book goes on sale.** Every address printed in The
      Bridge returns "404 page not found" on the live site today (checked 17
      Dec 2026): `sokwe-b.com/resources`, `/resources/current-ai-tools`,
      `/resources/the-bridge-plan.pdf`, `/resources/sources`. The pages work
      locally; they only need committing, pushing and deploying.
- [ ] **Buy `sokweb.com` and redirect it to `sokwe-b.com`.** On page xiii the
      address breaks across a line at the hyphen ("Sokwe-" / "b.com"), so some
      readers will type `sokweb.com`. That domain is parked and for sale at
      HugeDomains, so they land on an advert.
- [ ] **Save the work to GitHub.** About 54 files have changed since the last
      commit (24 October 2026): accounts, admin, the personality test, the book
      page, resources and the Neon database. Until they are committed and
      pushed, they exist only on this laptop.
- [ ] **Sign-in and sign-up.** The code is finished. It needs the keys:
  - [ ] Google: create the OAuth client and put `AUTH_GOOGLE_ID` and
        `AUTH_GOOGLE_SECRET` in `.env.local`. Publish the app in Google
        Cloud so anyone can sign in, not just test users.
  - [ ] Resend: verify `sokwe-b.com` (DNS records) and put `AUTH_RESEND_KEY`
        in `.env.local`.
  - [ ] Set `ADMIN_EMAILS` (who can open `/admin`).
  - [ ] Test both ways of signing in at `http://localhost:3000/en/account`.
- [ ] **Vercel (live site) settings.** Add `DATABASE_URL`, a new `AUTH_SECRET`
      (`npx auth secret`), the Google and Resend keys, `EMAIL_FROM`,
      `ADMIN_EMAILS`, the three `GOOGLE_*` Sheets keys and
      `NEXT_PUBLIC_SITE_URL`. Then redeploy. Without `DATABASE_URL`, forms
      only reach the Google Sheet and sign-in does not work.
- [ ] **Vercel plan.** The free Hobby plan is for non-commercial sites only.
      Sokwe-b is a business, so it should move to Pro.
- [ ] **Run `npm run check:forms` against the live site** after deploying:
      `BASE_URL=https://sokwe-b.com npm run check:forms`. It sends a test
      through every form, checks the row in Neon and deletes it again. It
      passed locally on 17 Dec 2026, but the Google Sheet copy could not be
      tested here because the `GOOGLE_*` keys are not in `.env.local`.
- [ ] **Send one real test of every form** on the live site, and check that a
      row appears in `/admin` and in the Google Sheet: mailing list, contact,
      waitlist, business inquiry, career guidance, job application, bulk order.

## The Bridge book page

Everything is in `lib/book.ts`. Run `LAUNCH_CHECK=1 npm test` to see what is
still missing. Right now all six are:

- [ ] Paperback price
- [ ] Paperback Amazon link
- [ ] Paperback delivery details (areas, cost, time)
- [ ] Ebook price
- [ ] Kindle Amazon link
- [ ] Official "Available at Amazon" badge (saved in `public/book/`)
- [ ] High-resolution cover from the designer (the current one is a 900 px
      image taken from the PDF)

### Fix in the next printing of the book

- [ ] Page xiii: keep `sokwe-b.com/resources` on one line, with no break at
      the hyphen.
- [ ] Page 73: "the person you have began to understand" should be "begun".
- [ ] Page 181: "some of its alarmist" should be "some of it alarmist".

### When the course videos are live

- [ ] The book sends readers to "The Bridge online course" (chapter 6 and the
      Bridge Plan) and to free courses on "Sokwe-b Education" (chapters 4 and
      8). The book page links to the course on the home page, which still says
      the videos are in production. Update the home page and the book page's
      "About the author" line when the first lessons are online.

## Footer pages that do not exist yet

- [ ] Privacy Policy, Data Controller and Sustainability Mission still link to
      the home page. The site collects names, emails, test results and sign-ins,
      so the privacy policy and data controller pages matter most (Kenya's Data
      Protection Act 2019). Have them written or checked by someone qualified.

## Translations

- [ ] Swahili, French, Arabic and Portuguese only have the original pages.
      These sections are still English-only in `messages/*.json`: `resources`,
      `tools`, `sources`, `test` (personality test), `account` and `book`
      (about 340 lines), including the new book-page sections about Leah, Rafa
      and Nusrat and about the author. Visitors see the English text until they are
      translated, so nothing breaks.

## Local setup (only matters on this laptop)

- [ ] Add the three `GOOGLE_*` Sheets keys to `.env.local` if you want local
      form tests to reach the Sheet as well (right now they only go to Neon).
- [ ] Restart Claude Code and run `/mcp` to sign in to the Neon plugin.

## Later (nice to have)

- [ ] Mobile app: the home page says "iPhone & Android app · Coming soon".
      Update the text when it exists, or remove it.
- [ ] Spam protection: the form rate limit is per server instance, so on
      Vercel it only slows casual spam (see `lib/rateLimit.ts`). If spam
      becomes a problem, move it to a shared store such as Upstash Redis.

## Done

- [x] The Bridge is linked from the navbar, the footer and the home page; the
      home page now says the book is published (17 Dec 2026)
- [x] Book page: chapter lines match the book; new sections on the three
      characters and the author (17 Dec 2026)
- [x] Sources page: each topic names its book chapters; added sources for the
      92-study personality review, microplastics in blood and LinkedIn's age
      limit; all links checked (17 Dec 2026)
- [x] Personality test checked against chapter 1: all 40 statements, the
      scoring key and the result rules match the book (17 Dec 2026)

- [x] Neon database connected; all tables created (17 Dec 2026)
- [x] Every form saves to Neon and the Google Sheet
- [x] Next.js upgraded to 16.5.3; `npm audit` shows 0 vulnerabilities, and the
      tests and build pass (17 Dec 2026)
- [x] `.env.example` lists every setting
