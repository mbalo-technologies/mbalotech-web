import { defineConfig, devices } from "@playwright/test";

/**
 * Two production builds run side by side:
 * - "site" is exactly what ships.
 * - "fixtures" uses test content and a configured contact form backed by a local mail stub,
 *   so article pages and the form are covered without publishing sample content.
 * Build both first with "pnpm build:e2e".
 */
export const SITE = "http://localhost:3100";
export const FIXTURES = "http://localhost:3101";
export const MAIL_STUB = "http://localhost:3102";

const reuseExistingServer = !process.env.CI;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { ...devices["Desktop Chrome"], trace: "retain-on-failure" },
  projects: [
    { name: "site", testMatch: "site/**", use: { baseURL: SITE } },
    { name: "fixtures", testMatch: "fixtures/**", use: { baseURL: FIXTURES } },
  ],
  webServer: [
    { command: "node tests/e2e/mail-stub.mjs", url: MAIL_STUB, reuseExistingServer },
    { command: "node scripts/e2e.mjs start site", url: SITE, reuseExistingServer },
    {
      command: "node scripts/e2e.mjs start fixtures",
      url: FIXTURES,
      reuseExistingServer,
    },
  ],
});
