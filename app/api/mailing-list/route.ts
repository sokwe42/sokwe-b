import { handleFormSubmission } from "@/lib/formSubmission";
import { mailingListSchema } from "@/lib/validation";

// Columns: Timestamp, Name, Email, Message
export async function POST(req: Request) {
  return handleFormSubmission(req, {
    schema: mailingListSchema,
    sheetTab: "Mailing List",
    rateLimitKey: "mailing-list",
    mapToRow: (data) => [data.name, data.email, data.message ?? ""],
  });
}
