import { afterEach, describe, expect, it, vi } from "vitest";

// lib/admin reads the session through Auth.js, which needs a running Next server.
vi.mock("@/lib/session", () => ({ getSession: vi.fn() }));

const { isAdminEmail, toCsv } = await import("@/lib/admin");

describe("isAdminEmail", () => {
  afterEach(() => {
    delete process.env.ADMIN_EMAILS;
  });

  it("matches the listed addresses, ignoring case and spaces", () => {
    process.env.ADMIN_EMAILS = " Boss@Example.com , helper@example.com";
    expect(isAdminEmail("boss@example.com")).toBe(true);
    expect(isAdminEmail("HELPER@example.com")).toBe(true);
    expect(isAdminEmail("someone@example.com")).toBe(false);
  });

  it("lets nobody in when the list is empty or no one is signed in", () => {
    expect(isAdminEmail("boss@example.com")).toBe(false);
    process.env.ADMIN_EMAILS = "boss@example.com";
    expect(isAdminEmail(null)).toBe(false);
    expect(isAdminEmail("")).toBe(false);
  });
});

describe("toCsv", () => {
  it("quotes commas, quotes and new lines", () => {
    const csv = toCsv({ columns: ["Name", "Message"], rows: [["Jo, Jr", 'Said "hi"\nthen left']] });
    expect(csv).toBe('﻿Name,Message\r\n"Jo, Jr","Said ""hi""\nthen left"\r\n');
  });

  it("stops form answers from running as spreadsheet formulas", () => {
    const csv = toCsv({ columns: ["Message"], rows: [["=HYPERLINK(\"http://x\")"], ["+254 708"], ["-1"], ["@sum"]] });
    expect(csv.split("\r\n").slice(1, 5)).toEqual([`"'=HYPERLINK(""http://x"")"`, "'+254 708", "'-1", "'@sum"]);
  });
});
