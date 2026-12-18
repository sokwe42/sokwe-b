import { describe, expect, it, vi, beforeEach } from "vitest";
import { z } from "zod";

const appendRowMock = vi.fn();
const saveSubmissionMock = vi.fn();
const hasDatabaseMock = vi.fn();

vi.mock("@/lib/googleSheets", () => ({
  appendRow: appendRowMock,
}));

vi.mock("@/lib/submissions", () => ({
  saveSubmission: saveSubmissionMock,
  hasDatabase: hasDatabaseMock,
}));

const { handleFormSubmission } = await import("@/lib/formSubmission");

const schema = z.object({
  name: z.string().min(1),
  website: z.string().optional().or(z.literal("")),
});

function makeRequest(body: unknown, ip = `1.1.1.${Math.floor(Math.random() * 254) + 1}`) {
  return new Request("http://localhost/api/test", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
}

describe("handleFormSubmission", () => {
  beforeEach(() => {
    appendRowMock.mockReset();
    appendRowMock.mockResolvedValue(undefined);
    saveSubmissionMock.mockReset();
    saveSubmissionMock.mockResolvedValue(undefined);
    hasDatabaseMock.mockReset();
    hasDatabaseMock.mockReturnValue(false);
  });

  it("appends a row and returns success for a valid payload", async () => {
    const req = makeRequest({ name: "Jo" });
    const res = await handleFormSubmission(req, {
      schema,
      sheetTab: "Widgets",
      rateLimitKey: `test-valid-${Math.random()}`,
      mapToRow: (data) => [data.name],
    });

    expect(res.status).toBe(200);
    expect(appendRowMock).toHaveBeenCalledTimes(1);
    const [sheetTab, row] = appendRowMock.mock.calls[0];
    expect(sheetTab).toBe("Widgets");
    expect(row[1]).toBe("Jo"); // row[0] is the timestamp handleFormSubmission prepends
    await expect(res.json()).resolves.toEqual({ success: true });
  });

  it("returns 400 and skips the append on invalid input", async () => {
    const req = makeRequest({ name: "" });
    const res = await handleFormSubmission(req, {
      schema,
      sheetTab: "Widgets",
      rateLimitKey: `test-invalid-${Math.random()}`,
      mapToRow: (data) => [data.name],
    });

    expect(res.status).toBe(400);
    expect(appendRowMock).not.toHaveBeenCalled();
  });

  it("pretends success and skips the append when the honeypot is filled", async () => {
    const req = makeRequest({ name: "Jo", website: "http://spam.example" });
    const res = await handleFormSubmission(req, {
      schema,
      sheetTab: "Widgets",
      rateLimitKey: `test-honeypot-${Math.random()}`,
      mapToRow: (data) => [data.name],
    });

    expect(res.status).toBe(200);
    expect(appendRowMock).not.toHaveBeenCalled();
    expect(saveSubmissionMock).not.toHaveBeenCalled();
  });

  it("returns a generic 500 JSON body when the Sheets append throws", async () => {
    // Covers both a bad service-account key and a transient Sheets API
    // failure — either way the client gets our JSON contract, never a raw
    // stack trace or an empty response body.
    appendRowMock.mockRejectedValue(new Error("Google Sheets append failed (403): PERMISSION_DENIED"));
    const req = makeRequest({ name: "Jo" });
    const res = await handleFormSubmission(req, {
      schema,
      sheetTab: "Widgets",
      rateLimitKey: `test-error-${Math.random()}`,
      mapToRow: (data) => [data.name],
    });

    expect(res.status).toBe(500);
    const data = await res.json();
    expect(data.error).toBe("Could not save. Please try again.");
    expect(data.error).not.toContain("PERMISSION_DENIED");
  });

  it("saves every field except the honeypot to the database when one is set up", async () => {
    hasDatabaseMock.mockReturnValue(true);
    const req = makeRequest({ name: "Jo", website: "" });
    const res = await handleFormSubmission(req, {
      schema,
      sheetTab: "Widgets",
      rateLimitKey: `test-db-${Math.random()}`,
      mapToRow: (data) => [data.name],
    });

    expect(res.status).toBe(200);
    expect(saveSubmissionMock).toHaveBeenCalledWith("Widgets", { name: "Jo" });
    expect(appendRowMock).toHaveBeenCalledTimes(1);
  });

  it("still succeeds when the Sheet fails but the database saved it", async () => {
    hasDatabaseMock.mockReturnValue(true);
    appendRowMock.mockRejectedValue(new Error("Google Sheets append failed (503)"));
    const res = await handleFormSubmission(makeRequest({ name: "Jo" }), {
      schema,
      sheetTab: "Widgets",
      rateLimitKey: `test-sheet-down-${Math.random()}`,
      mapToRow: (data) => [data.name],
    });

    expect(res.status).toBe(200);
  });

  it("returns 500 only when both the database and the Sheet fail", async () => {
    hasDatabaseMock.mockReturnValue(true);
    appendRowMock.mockRejectedValue(new Error("sheet down"));
    saveSubmissionMock.mockRejectedValue(new Error("db down"));
    const res = await handleFormSubmission(makeRequest({ name: "Jo" }), {
      schema,
      sheetTab: "Widgets",
      rateLimitKey: `test-both-down-${Math.random()}`,
      mapToRow: (data) => [data.name],
    });

    expect(res.status).toBe(500);
  });

  it("returns 400 for a malformed JSON body", async () => {
    const req = new Request("http://localhost/api/test", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "1.1.1.1" },
      body: "not json",
    });
    const res = await handleFormSubmission(req, {
      schema,
      sheetTab: "Widgets",
      rateLimitKey: `test-badjson-${Math.random()}`,
      mapToRow: (data) => [data.name],
    });

    expect(res.status).toBe(400);
  });

  it("returns 429 once the rate limit is exceeded", async () => {
    const rateLimitKey = `test-rl-${Math.random()}`;
    const ip = "2.2.2.2";

    for (let i = 0; i < 5; i++) {
      const res = await handleFormSubmission(makeRequest({ name: "Jo" }, ip), {
        schema,
        sheetTab: "Widgets",
        rateLimitKey,
        mapToRow: (data) => [data.name],
      });
      expect(res.status).toBe(200);
    }

    const blocked = await handleFormSubmission(makeRequest({ name: "Jo" }, ip), {
      schema,
      sheetTab: "Widgets",
      rateLimitKey,
      mapToRow: (data) => [data.name],
    });

    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBeTruthy();
  });
});
