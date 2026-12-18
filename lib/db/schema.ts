import { index, integer, jsonb, pgTable, primaryKey, serial, text, timestamp } from "drizzle-orm/pg-core";
import type { AdapterAccountType } from "next-auth/adapters";

// The first four tables are the ones Auth.js expects (see @auth/drizzle-adapter).
// Change them only together with the adapter.

export const users = pgTable("user", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").unique(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
  // Not part of the Auth.js schema; filled in by the database when an account is made.
  createdAt: timestamp("createdAt", { mode: "date" }).notNull().defaultNow(),
});

export const accounts = pgTable(
  "account",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [primaryKey({ columns: [account.provider, account.providerAccountId] })]
);

export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (vt) => [primaryKey({ columns: [vt.identifier, vt.token] })]
);

// One row per finished personality colours test. A user keeps every attempt;
// the page shows the latest one.
export const testResults = pgTable(
  "test_result",
  {
    id: serial("id").primaryKey(),
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    answers: integer("answers").array().notNull(),
    red: integer("red").notNull(),
    yellow: integer("yellow").notNull(),
    green: integer("green").notNull(),
    blue: integer("blue").notNull(),
    createdAt: timestamp("createdAt", { mode: "date" }).notNull().defaultNow(),
  },
  (t) => [index("test_result_user_idx").on(t.userId, t.createdAt)]
);

// Every form on the site, one row per submission. `form` is the form's name
// (the same as its Google Sheet tab) and `data` holds all of its fields, so a
// new form needs no database change. Name and email are copied out for search.
export const formSubmissions = pgTable(
  "form_submission",
  {
    id: serial("id").primaryKey(),
    form: text("form").notNull(),
    name: text("name"),
    email: text("email"),
    data: jsonb("data").$type<Record<string, unknown>>().notNull(),
    createdAt: timestamp("createdAt", { mode: "date" }).notNull().defaultNow(),
  },
  (t) => [index("form_submission_form_idx").on(t.form, t.createdAt), index("form_submission_email_idx").on(t.email)]
);
