// Every fact about the book that still has to be supplied lives here.
// Until a value is filled in, the book page hides it (a price) or shows
// "link coming soon" (a buy button), so nothing half-finished goes live.
// Run `LAUNCH_CHECK=1 npm test` to list what is still missing.

export const book = {
  title: "The Bridge",
  subtitle: "Crossing from Who You Are to Who You Are Becoming",
  author: "Pascal Aloo",
  publisher: "Sokwe-b Education",
  edition: "First edition",
  year: 2026,
  // A 900 px image taken from the PDF. Replace with the designer's high-resolution file.
  cover: { src: "/book/the-bridge-cover.jpg", width: 901, height: 1441 },
  // Official "Available at Amazon" badge from Amazon's brand guidelines, saved in
  // public/book/. Leave empty to show the word "Amazon" instead.
  amazonBadge: "",
  paperback: {
    isbn: "978-9914-9052-1-2",
    price: "", // e.g. "KES 1,500" or "US$ 12.99"
    url: "", // Amazon product page for the paperback
    delivery: "", // areas, cost and time
  },
  ebook: {
    isbn: "978-9914-9052-0-5",
    price: "",
    url: "", // Amazon product page for the Kindle ebook
  },
};

export function missingBookFacts(): string[] {
  const missing: string[] = [];
  if (!book.paperback.price) missing.push("paperback price");
  if (!book.paperback.url) missing.push("paperback Amazon link");
  if (!book.paperback.delivery) missing.push("paperback delivery details");
  if (!book.ebook.price) missing.push("ebook price");
  if (!book.ebook.url) missing.push("Kindle Amazon link");
  if (!book.amazonBadge) missing.push("Amazon badge");
  return missing;
}
