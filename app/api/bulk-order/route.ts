import { handleFormSubmission } from "@/lib/formSubmission";
import { bulkOrderSchema } from "@/lib/validation";

// Columns: Timestamp, Name, Email
export async function POST(req: Request) {
  return handleFormSubmission(req, {
    schema: bulkOrderSchema,
    sheetTab: "Bulk Orders",
    rateLimitKey: "bulk-order",
    mapToRow: (data) => [data.name, data.email],
  });
}
