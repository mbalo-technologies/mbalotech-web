import { expect, test } from "@playwright/test";
import { expectAccessible } from "../checks";

test("the main navigation reaches every page and marks the current one", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const label of ["Projects", "Engineering", "About", "Contact", "Home"]) {
    await nav.getByRole("link", { name: label }).click();
    await expect(nav.locator('[aria-current="page"]')).toHaveText(label);
  }
});

test("the skip link comes first and moves focus to the content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});

test("the theme follows the system, then remembers a manual choice", async ({ page }) => {
  const html = page.locator("html");
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(html).toHaveClass(/\bdark\b/);
  await page.emulateMedia({ colorScheme: "light" });
  await expect(html).toHaveClass(/\blight\b/);

  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(html).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(html).toHaveClass(/\bdark\b/);
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();
});

test("project filters update the address and can be cleared", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: /Computer Graphics/ }).click();
  await expect(page).toHaveURL(/category=computer-graphics/);
  await expect(page.getByText("No projects match")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await page.getByRole("link", { name: "BudgetFlow" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("BudgetFlow");
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("the menu works by keyboard", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: /(open|close) menu/i });
    const menu = page.getByRole("navigation", { name: "Mobile" });
    await expect(menu).toBeHidden();

    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(menu).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expectAccessible(page);

    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name: "Home" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();

    await page.keyboard.press("Enter");
    await menu.getByRole("link", { name: "About" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "About Mbalo Technologies",
    );
    await expect(menu).toBeHidden();
  });

  test("controls are large enough to tap", async ({ page }) => {
    await page.goto("/");
    for (const control of await page.locator("header button:visible").all()) {
      const box = await control.boundingBox();
      expect(Math.min(box!.width, box!.height)).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("content is still there", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.getByRole("link", { name: "BudgetFlow" })).toBeVisible();
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Engineering With Purpose." }),
    ).toBeVisible();
  });
});

test("the hero headline keeps its two lines at every width", async ({ page }) => {
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  for (const width of [320, 390, 768, 1024, 1280, 1440, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const lines = await heading.evaluate(
      (h1) => h1.clientHeight / parseFloat(getComputedStyle(h1).lineHeight),
    );
    expect(Math.round(lines), `lines at ${width}px`).toBe(2);
  }
});
