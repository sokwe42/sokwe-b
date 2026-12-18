import { z } from "zod";

// Honeypot: real users never see or fill this field (see components/*Form.js).
// Must stay permissive here (no max(0)) so a filled value still passes schema
// validation — handleFormSubmission is what turns a non-empty value into a
// silent no-op response, rather than a 400 that would tip off the bot.
const honeypot = z.string().max(500).optional().or(z.literal(""));

const email = z
  .string({ error: "Email is required" })
  .trim()
  .min(1, "Email is required")
  .max(254)
  .email("Enter a valid email address");
const requiredText = (label: string, max: number) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} is too long`);
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "Too long")
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined));

export const businessInquirySchema = z.object({
  company: requiredText("Company name", 160),
  email,
  training_area: optionalText(160),
  message: optionalText(2000),
  website: honeypot,
});

export const careerGuidanceSchema = z.object({
  name: requiredText("Name", 120),
  email,
  interests: requiredText("Interests", 1000),
  goals: requiredText("Goals", 1000),
  website: honeypot,
});

export const jobApplicationSchema = z.object({
  name: requiredText("Name", 120),
  email,
  role: optionalText(160),
  experience: optionalText(2000),
  website: honeypot,
});

export const mailingListSchema = z.object({
  name: requiredText("Name", 120),
  email,
  message: optionalText(2000),
  website: honeypot,
});

export type BusinessInquiryInput = z.infer<typeof businessInquirySchema>;
export type CareerGuidanceInput = z.infer<typeof careerGuidanceSchema>;
export type JobApplicationInput = z.infer<typeof jobApplicationSchema>;
export type MailingListInput = z.infer<typeof mailingListSchema>;

export const bulkOrderSchema = z.object({
  name: requiredText("Name", 120),
  email,
  website: honeypot,
});
