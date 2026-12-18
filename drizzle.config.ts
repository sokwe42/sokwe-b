import { defineConfig } from "drizzle-kit";

// Run `npx drizzle-kit migrate` with DATABASE_URL set to create or update the tables.
export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
});
