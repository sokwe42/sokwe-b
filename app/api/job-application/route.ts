import { handleFormSubmission } from "@/lib/formSubmission";
import { jobApplicationSchema } from "@/lib/validation";

// Columns: Timestamp, Name, Email, Role, Experience
export async function POST(req: Request) {
  return handleFormSubmission(req, {
    schema: jobApplicationSchema,
    sheetTab: "Job Applications",
    rateLimitKey: "job-application",
    mapToRow: (data) => [data.name, data.email, data.role ?? "", data.experience ?? ""],
  });
}
