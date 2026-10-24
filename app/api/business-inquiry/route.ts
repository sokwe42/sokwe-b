import { handleFormSubmission } from "@/lib/formSubmission";
import { businessInquirySchema } from "@/lib/validation";

// Columns: Timestamp, Company, Email, Training Area, Message
export async function POST(req: Request) {
  return handleFormSubmission(req, {
    schema: businessInquirySchema,
    sheetTab: "Business Inquiries",
    rateLimitKey: "business-inquiry",
    mapToRow: (data) => [data.company, data.email, data.training_area ?? "", data.message ?? ""],
  });
}
