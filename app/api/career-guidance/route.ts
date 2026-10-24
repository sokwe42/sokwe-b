import { handleFormSubmission } from "@/lib/formSubmission";
import { careerGuidanceSchema } from "@/lib/validation";

// Columns: Timestamp, Name, Email, Interests, Goals
export async function POST(req: Request) {
  return handleFormSubmission(req, {
    schema: careerGuidanceSchema,
    sheetTab: "Career Guidance",
    rateLimitKey: "career-guidance",
    mapToRow: (data) => [data.name, data.email, data.interests, data.goals],
  });
}
