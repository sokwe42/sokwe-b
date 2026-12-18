import { describe, expect, it } from "vitest";
import { rowsToList } from "@/lib/aiTools";
import aiTools from "@/lib/data/aiTools.json";
import topics from "@/lib/data/sources.json";

const HEADER = ["Group", "Name", "Company", "One line", "Link", "Link text", "Logo", "Updated"];

describe("saved AI tools list", () => {
  it("has 44 tools in 9 groups", () => {
    expect(aiTools).toHaveLength(9);
    expect(aiTools.flatMap((g) => g.tools)).toHaveLength(44);
  });

  it("gives every tool an https link", () => {
    for (const tool of aiTools.flatMap((g) => g.tools)) {
      expect(tool.url).toMatch(/^https:\/\//);
    }
  });
});

describe("sources", () => {
  it("has 49 sources in 6 topics with the ids linked from /resources", () => {
    expect(topics.map((t) => t.id)).toEqual([
      "knowing-yourself",
      "the-modern-world",
      "digital-skills",
      "artificial-intelligence",
      "personal-brand",
      "climate",
    ]);
    expect(topics.flatMap((t) => t.notes)).toHaveLength(49);
  });

  it("names the book chapters each topic covers", () => {
    for (const topic of topics) {
      expect(topic.chapters).toMatch(/^Chapters? \d/);
    }
  });

  it("never cites book page numbers", () => {
    const text = JSON.stringify(topics);
    expect(text).not.toMatch(/from the book|\bp\.\s?\d|\bpage \d/i);
  });
});

describe("rowsToList", () => {
  it("places tools under their group and takes the latest Updated date", () => {
    const list = rowsToList([
      HEADER,
      ["Writing", "Tool A", "Co A", "Line A", "https://a.example", "", "", "2026-11-01"],
      ["Chat assistants", "Tool B", "Co B", "Line B", "https://www.b.example", "b.example", "b.svg", "2027-01-05"],
    ]);

    expect(list.groups.map((g) => g.title)).toEqual(["Chat assistants", "Writing"]);
    expect(list.groups[1].tools[0].site).toBe("a.example");
    expect(list.reviewed.toISOString().slice(0, 10)).toBe("2027-01-05");
  });

  it("skips rows without a group, name or link, and adds unknown groups at the end", () => {
    const list = rowsToList([
      HEADER,
      ["", "No group", "", "", "https://x.example"],
      ["Writing", "No link"],
      ["Brand new group", "Tool C", "Co C", "Line C", "https://c.example"],
    ]);

    expect(list.groups).toHaveLength(1);
    expect(list.groups[0].title).toBe("Brand new group");
  });
});
