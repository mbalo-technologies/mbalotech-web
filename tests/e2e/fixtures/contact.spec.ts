import { expect, test, type Page } from "@playwright/test";
import { expectAccessible, expectNoOverflow } from "../checks";

const MAIL_STUB = "http://localhost:3102";

async function fill(page: Page, subject: string) {
  await page.getByLabel("Name").fill("Ada");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Subject").fill(subject);
  await page
    .getByLabel("Message", { exact: true })
    .fill("A message that is long enough.");
}

const send = (page: Page) => page.getByRole("button", { name: "Send message" }).click();

// The site rejects forms completed faster than a person could manage.
const pause = (page: Page) => page.waitForTimeout(3200);

test("a message is delivered", async ({ page, request }) => {
  const subject = `Delivered ${Date.now()}`;
  await page.goto("/contact");
  await fill(page, subject);
  await pause(page);
  await send(page);
  await expect(page.getByText("Message sent")).toBeVisible();
  const messages = await (await request.get(MAIL_STUB)).json();
  expect(messages).toContainEqual(
    expect.objectContaining({
      subject: `[Website] ${subject}`,
      reply_to: "ada@example.com",
    }),
  );
});

test("errors are attached to fields, focused, and keep what was typed", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.getByLabel("Name").fill("Ada");
  await page.getByLabel("Email").fill("nope");
  await send(page);
  await expect(page.getByLabel("Email")).toBeFocused();
  await expect(page.getByLabel("Email")).toHaveAccessibleDescription(/valid email/);
  await expect(page.getByLabel("Name")).toHaveValue("Ada");
  // Focus scrolled the page; go back up so the sticky header covers nothing while measuring.
  await page.evaluate(() => window.scrollTo(0, 0));
  await expectAccessible(page);
  await expectNoOverflow(page);
});

test("a failed delivery is reported", async ({ page }) => {
  await page.goto("/contact");
  await fill(page, "FAIL");
  await pause(page);
  await send(page);
  await expect(
    page.getByRole("alert").filter({ hasText: "could not be sent" }),
  ).toBeVisible();
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue(/long enough/);
});

test("an instant submission is not sent", async ({ page, request }) => {
  await page.goto("/contact");
  await fill(page, "Too fast");
  await send(page);
  await expect(page.getByRole("alert").filter({ hasText: "was not sent" })).toBeVisible();
  const messages = await (await request.get(MAIL_STUB)).json();
  expect(messages).not.toContainEqual(
    expect.objectContaining({ subject: "[Website] Too fast" }),
  );
});
