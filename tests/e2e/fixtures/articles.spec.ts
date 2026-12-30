import { expect, test } from "@playwright/test";
import { expectAccessible, expectNoOverflow } from "../checks";

test.use({ reducedMotion: "reduce" });

test("the journal lists articles newest first and leaves out drafts", async ({
  page,
}) => {
  await page.goto("/engineering");
  await expect(page.getByRole("status")).toHaveText("3 articles");
  await expect(page.locator("main h2")).toHaveText([
    "Fixture on ledgers",
    "Fixture on memory layout",
    "Fixture on sockets",
  ]);
  expect((await page.goto("/engineering/fixture-draft"))?.status()).toBe(404);
});

test("search and category survive a reload", async ({ page }) => {
  await page.goto("/engineering");
  await page.getByRole("button", { name: /Systems Programming/ }).click();
  await page
    .getByRole("searchbox", { name: "Search articles" })
    .pressSequentially("sockets");
  await expect(page.getByRole("status")).toHaveText("1 article");
  await expect(page).toHaveURL(/category=systems-programming&q=sockets$/);
  await page.reload();
  await expect(page.getByRole("status")).toHaveText("1 article");
  await expect(page.getByRole("searchbox")).toHaveValue("sockets");
});

test("an article renders with highlighting, contents and related articles", async ({
  page,
}) => {
  await page.goto("/engineering/fixture-memory");
  await expect(page.locator('time[datetime="2026-02-10"]')).toHaveText(
    "10 February 2026",
  );
  await expect(page.getByText("1 min read").first()).toBeVisible();

  const contents = page.getByRole("navigation", { name: "On this page" });
  await contents.getByRole("link", { name: "Alignment" }).click();
  await expect(page).toHaveURL(/#alignment$/);
  await expect(page.locator("h3#alignment")).toBeInViewport();

  const colours = await page
    .locator("pre code span[style]")
    .evaluateAll((spans) => new Set(spans.map((s) => getComputedStyle(s).color)).size);
  expect(colours).toBeGreaterThan(1);
  await expect(page.locator("[data-highlighted-line]")).toHaveCount(1);

  const related = page.getByRole("region", { name: "Related articles" });
  await expect(related.getByRole("link")).toHaveText(["Fixture on sockets"]);
  const data = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(data!)).toMatchObject({
    "@type": "BlogPosting",
    datePublished: "2026-02-10",
  });
});

for (const path of ["/", "/engineering", "/engineering/fixture-memory", "/projects"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} with content is accessible in ${colorScheme} mode`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);
      await expectAccessible(page);
      await expectNoOverflow(page);
    });
  }
}

test("projects combine technology and category filters", async ({ page }) => {
  await page.goto("/projects");
  await page.getByLabel("Technology").selectOption("Rust");
  await expect(page.getByRole("status")).toHaveText("1 project");
  await expect(
    page.getByRole("link", { name: "Source code for Fixture Renderer" }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Backend Engineering/ }).click();
  await expect(page.getByText("No projects match")).toBeVisible();
});

test("the header link resets an active filter", async ({ page }) => {
  await page.goto("/projects?category=backend-engineering");
  await expect(page.getByRole("status")).toHaveText("1 project");
  const nav = page.getByRole("navigation", { name: "Main" });
  await nav.getByRole("link", { name: "Projects" }).click();
  await expect(page.getByRole("status")).toHaveText("2 projects");
});
