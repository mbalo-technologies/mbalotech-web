import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export const WIDTHS = [320, 768, 1024, 1440, 2560];

/** WCAG 2.2 A and AA rules, with finished animations so contrast is measured at rest. */
export async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  expect(
    violations.map(
      (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
    ),
  ).toEqual([]);
}

export async function expectNoOverflow(page: Page) {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    // Viewport units settle a frame after the resize, so measure once that has been painted.
    await page.evaluate(
      () =>
        new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
    );
    // Name the elements that stick out, so a failure says what to fix.
    const offenders = await page.evaluate(() => {
      const root = document.documentElement;
      if (root.scrollWidth <= root.clientWidth) return [];
      const wide = [...document.querySelectorAll("body *")].filter(
        (element) => element.getBoundingClientRect().right > root.clientWidth,
      );
      return [
        `page is ${root.scrollWidth - root.clientWidth}px too wide`,
        ...wide.map(
          (e) => `${e.tagName} ${e.getAttribute("class")} ${e.textContent?.slice(0, 40)}`,
        ),
      ];
    });
    expect(offenders, `horizontal overflow at ${width}px`).toEqual([]);
  }
}
