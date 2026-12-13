import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { HomeVideo } from "./HomeVideo";

it.each([
  ["en", "Watch demo", "30s"],
  ["ja", "デモを見る", "30秒"],
] as const)("offers the %s demo without loading YouTube on page load", (locale, label, duration) => {
  const html = renderToStaticMarkup(<HomeVideo locale={locale} />);
  expect(html).toContain('aria-haspopup="dialog"');
  expect(html).toContain(label);
  expect(html).toContain(duration);
  expect(html).not.toContain("<iframe");
  expect(html).not.toContain("youtube");
});
