// Builds and starts the two copies of the site used by the end-to-end tests.
//   node scripts/e2e.mjs build            build both, one after the other
//   node scripts/e2e.mjs start <name>     start "site" (3100) or "fixtures" (3101)
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Blank values override any local .env file, so results never depend on personal settings.
const shared = { GITHUB_SYNC: "off", GITHUB_TOKEN: "", CONTENT_DIR: "" };
const targets = {
  site: {
    port: "3100",
    env: {
      ...shared,
      NEXT_DIST_DIR: ".next-e2e-site",
      RESEND_API_KEY: "",
      CONTACT_TO_EMAIL: "",
      CONTACT_FROM_EMAIL: "",
    },
  },
  fixtures: {
    port: "3101",
    env: {
      ...shared,
      NEXT_DIST_DIR: ".next-e2e-fixtures",
      CONTENT_DIR: "tests/fixtures/content",
      RESEND_API_KEY: "test-key",
      RESEND_API_URL: "http://localhost:3102/emails",
      CONTACT_TO_EMAIL: "to@example.com",
      CONTACT_FROM_EMAIL: "from@example.com",
    },
  },
};

const run = (args, env) =>
  new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [next, ...args], {
      stdio: "inherit",
      env: { ...process.env, ...env },
    });
    for (const signal of ["SIGINT", "SIGTERM"])
      process.on(signal, () => child.kill(signal));
    // A null code or 143 means we were asked to stop.
    child.on("exit", (code) =>
      code && code !== 143
        ? reject(new Error(`next ${args[0]} exited with ${code}`))
        : resolve(),
    );
  });

const [command, name] = process.argv.slice(2);
if (command === "build") {
  for (const target of Object.values(targets)) await run(["build"], target.env);
} else if (command === "start" && targets[name]) {
  await run(["start", "-p", targets[name].port], targets[name].env);
} else {
  console.error("Usage: node scripts/e2e.mjs build | start <site|fixtures>");
  process.exit(1);
}
