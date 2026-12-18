import { desc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { testResults } from "@/lib/db/schema";
import type { Totals } from "@/lib/personality";

// auth() needs the database. If it is down or not set up yet, treat the visitor
// as signed out so public pages keep working.
export async function getSession() {
  if (!process.env.DATABASE_URL) return null;
  try {
    return await auth();
  } catch (err) {
    console.error("Session lookup failed:", err);
    return null;
  }
}

export async function getLatestTotals(userId: string): Promise<Totals | null> {
  try {
    const [row] = await getDb()
      .select()
      .from(testResults)
      .where(eq(testResults.userId, userId))
      .orderBy(desc(testResults.createdAt))
      .limit(1);
    return row ? { r: row.red, y: row.yellow, g: row.green, b: row.blue } : null;
  } catch (err) {
    console.error("Loading test result failed:", err);
    return null;
  }
}
