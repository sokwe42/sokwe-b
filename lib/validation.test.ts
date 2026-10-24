import { describe, expect, it } from "vitest";
import {
  businessInquirySchema,
  careerGuidanceSchema,
  jobApplicationSchema,
  mailingListSchema,
} from "@/lib/validation";

describe("businessInquirySchema", () => {
  it("accepts a valid payload with optional fields omitted", () => {
    const result = businessInquirySchema.safeParse({ company: "Acme", email: "a@b.com" });
    expect(result.success).toBe(true);
  });

  it("rejects a missing company", () => {
    const result = businessInquirySchema.safeParse({ email: "a@b.com" });
    expect(result.success).toBe(false);
  });

  it("rejects a malformed email", () => {
    const result = businessInquirySchema.safeParse({ company: "Acme", email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("passes schema validation regardless of honeypot content", () => {
    // The schema must not reject a filled honeypot — handleFormSubmission
    // (see formSubmission.test.ts) is what turns it into a silent no-op,
    // rather than a 400 that would tip off the bot.
    const clean = businessInquirySchema.safeParse({ company: "Acme", email: "a@b.com", website: "" });
    expect(clean.success).toBe(true);

    const bot = businessInquirySchema.safeParse({ company: "Acme", email: "a@b.com", website: "http://spam.example" });
    expect(bot.success).toBe(true);
    if (bot.success) expect(bot.data.website).toBe("http://spam.example");
  });
});

describe("careerGuidanceSchema", () => {
  it("requires interests and goals", () => {
    const result = careerGuidanceSchema.safeParse({ name: "Jo", email: "a@b.com" });
    expect(result.success).toBe(false);
  });

  it("accepts a complete payload", () => {
    const result = careerGuidanceSchema.safeParse({
      name: "Jo",
      email: "a@b.com",
      interests: "tech",
      goals: "get a job",
    });
    expect(result.success).toBe(true);
  });
});

describe("jobApplicationSchema", () => {
  it("allows role and experience to be omitted", () => {
    const result = jobApplicationSchema.safeParse({ name: "Jo", email: "a@b.com" });
    expect(result.success).toBe(true);
  });
});

describe("mailingListSchema", () => {
  it("rejects an over-length name", () => {
    const result = mailingListSchema.safeParse({ name: "x".repeat(200), email: "a@b.com" });
    expect(result.success).toBe(false);
  });
});
