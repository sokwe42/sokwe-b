import { describe, expect, it } from "vitest";
import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import Results from "@/components/test/Results.js";
import messages from "@/messages/en.json";

function render(totals: { r: number; y: number; g: number; b: number }, emailedTo: string | null = null) {
  return renderToStaticMarkup(
    createElement(
      NextIntlClientProvider,
      // Its props type requires children, which createElement passes separately.
      { locale: "en", messages } as unknown as ComponentProps<typeof NextIntlClientProvider>,
      createElement(Results, { totals, emailedTo })
    )
  );
}

describe("Results", () => {
  it("shows the main, second and stretch colours for known totals", () => {
    const html = render({ r: 26, y: 45, g: 32, b: 37 });
    expect(html).toContain("tr-main tr-c-y");
    expect(html).toContain("<h2>Yellow</h2>");
    expect(html).toContain("The Influencer");
    expect(html).toMatch(/Second colour<\/p><h4 class="tr-ink-b">Blue/);
    expect(html).toMatch(/Stretch colour<\/p><h4 class="tr-ink-r">Red/);
    expect(html).toContain("45 of 50 · very strong");
    expect(html).toContain("26 of 50 · moderate");
    expect(html).toContain("Things to try as a Yellow");
    expect(html).toContain("sit opposite each other");
  });

  it("only shows the emailed note when an address is given", () => {
    expect(render({ r: 30, y: 30, g: 30, b: 30 })).not.toContain("tr-emailed");
    expect(render({ r: 30, y: 30, g: 30, b: 30 }, "a@b.com")).toContain("<strong>a@b.com</strong>");
  });
});
