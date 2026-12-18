import { describe, expect, it } from "vitest";
import { book, missingBookFacts } from "@/lib/book";

describe("book facts", () => {
  it("has both ISBNs", () => {
    expect(book.paperback.isbn).toBe("978-9914-9052-1-2");
    expect(book.ebook.isbn).toBe("978-9914-9052-0-5");
  });

  it("only links to Amazon over https", () => {
    for (const url of [book.paperback.url, book.ebook.url].filter(Boolean)) {
      expect(url).toMatch(/^https:\/\/(www\.)?amazon\./);
    }
  });

  // Before launch: LAUNCH_CHECK=1 npm test
  it.skipIf(process.env.LAUNCH_CHECK !== "1")("has every fact filled in for launch", () => {
    expect(missingBookFacts()).toEqual([]);
  });
});
