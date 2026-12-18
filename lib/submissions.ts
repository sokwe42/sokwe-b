import { getDb } from "@/lib/db";
import { formSubmissions } from "@/lib/db/schema";

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

// Saves one form submission to the database, the permanent record.
export async function saveSubmission(form: string, data: Record<string, unknown>): Promise<void> {
  const text = (v: unknown) => (typeof v === "string" && v ? v : null);
  await getDb().insert(formSubmissions).values({
    form,
    name: text(data.name) ?? text(data.company),
    email: text(data.email),
    data,
  });
}
