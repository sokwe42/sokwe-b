import type { ZodType } from "zod";
import { appendRow } from "@/lib/googleSheets";
import { getClientIp, rateLimit } from "@/lib/rateLimit";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

interface FormSubmissionOptions<T extends { website?: string }> {
  schema: ZodType<T>;
  sheetTab: string;
  rateLimitKey: string;
  mapToRow: (data: T) => (string | number)[];
}

export async function handleFormSubmission<T extends { website?: string }>(
  req: Request,
  { schema, sheetTab, rateLimitKey, mapToRow }: FormSubmissionOptions<T>
): Promise<Response> {
  const ip = getClientIp(req);
  const { allowed, retryAfterSeconds } = rateLimit(`${rateLimitKey}:${ip}`, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MS);

  if (!allowed) {
    return Response.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid submission.";
    return Response.json({ error: firstIssue }, { status: 400 });
  }

  if (parsed.data.website) {
    // Honeypot tripped: pretend success so bots don't retry, skip the sheet write.
    return Response.json({ success: true });
  }

  try {
    const timestamp = new Date().toISOString();
    await appendRow(sheetTab, [timestamp, ...mapToRow(parsed.data)]);
  } catch (err) {
    console.error(`${sheetTab} append failed:`, err);
    return Response.json({ error: "Could not save. Please try again." }, { status: 500 });
  }

  return Response.json({ success: true });
}
