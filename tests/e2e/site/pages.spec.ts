import { expect, test } from "@playwright/test";
import { expectAccessible, expectNoOverflow } from "../checks";

const pages = [
  { path: "/", heading: /Engineering Ideas\s*Into Reality\./ },
  { path: "/projects", heading: "Projects & Experiments" },
  { path: "/projects/budgetflow", heading: "BudgetFlow" },
  { path: "/engineering", heading: "Engineering Journal" },
  { path: "/about", heading: "About Mbalo Technologies" },
  { path: "/contact", heading: "Let's Connect." },
];

for (const { path, heading } of pages) {
  test.describe(path, () => {
    test.use({ reducedMotion: "reduce" });

    test("loads cleanly with complete metadata", async ({ page, baseURL }) => {
      const problems: string[] = [];
      page.on("pageerror", (error) => problems.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") problems.push(message.text());
      });
      const response = await page.goto(path, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);

      const canonical = `https://mbalotech.co.za${path === "/" ? "" : path}`;
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        canonical,
      );
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        /.{40,}/,
      );
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary_large_image",
      );
      const image = await page
        .locator('meta[property="og:image"]')
        .getAttribute("content");
      const card = await page.request.get(
        new URL(new URL(image!).pathname, baseURL).href,
      );
      expect(card.headers()["content-type"]).toBe("image/png");
      expect(problems).toEqual([]);
    });

    for (const colorScheme of ["light", "dark"] as const) {
      test(`is accessible in ${colorScheme} mode`, async ({ page }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        await page.goto(path);
        await expectAccessible(page);
      });
    }

    test("never scrolls sideways", async ({ page }) => {
      await page.goto(path);
      await expectNoOverflow(page);
    });
  });
}

test("every page title is unique", async ({ page }) => {
  const titles = [];
  for (const { path } of pages) {
    await page.goto(path);
    titles.push(await page.title());
  }
  expect(new Set(titles).size).toBe(pages.length);
  expect(titles[0]).toBe("Mbalo Technologies | Engineering Ideas Into Reality");
});

for (const path of ["/nope", "/projects/nope", "/engineering/nope"]) {
  test(`${path} is a real 404`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "This page does not exist.",
    );
  });
}

test("the 404 page is accessible", async ({ page }) => {
  await page.goto("/nope");
  await expectAccessible(page);
});

test("search engines get a sitemap and robots.txt", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("https://mbalotech.co.za/projects/budgetflow");
  expect(await (await request.get("/robots.txt")).text()).toContain("sitemap.xml");
});

test("the journal and contact pages are honest about what is not there yet", async ({
  page,
}) => {
  await page.goto("/engineering");
  await expect(page.getByText("The first note is still being written")).toBeVisible();
  await page.goto("/contact");
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
});
