import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contactSchema } from "@/lib/contact/schema";
import { createRateLimiter, looksAutomated, MIN_FILL_MS } from "@/lib/contact/spam";

const valid = {
  name: "Ada",
  email: "ada@example.com",
  subject: "Hello",
  message: "A message that is long enough.",
};

describe("contactSchema", () => {
  it("trims values and keeps the subject on one line", () => {
    const out = contactSchema.parse({ ...valid, name: " Ada ", subject: "Hi\r\nBcc: x" });
    expect(out).toMatchObject({ name: "Ada", subject: "Hi Bcc: x" });
  });

  it.each([
    ["name", " "],
    ["email", "nope"],
    ["subject", ""],
    ["message", "short"],
    ["message", "x".repeat(5001)],
  ])("rejects an invalid %s", (field, value) => {
    const result = contactSchema.safeParse({ ...valid, [field]: value });
    expect(result.error?.issues[0]?.path).toEqual([field]);
  });
});

describe("looksAutomated", () => {
  const now = 1_000_000;
  it("flags the hidden field, instant submissions and bad start times", () => {
    expect(looksAutomated({ honeypot: "x", startedAt: "" }, now)).toBe(true);
    expect(looksAutomated({ honeypot: "", startedAt: String(now - 100) }, now)).toBe(
      true,
    );
    expect(looksAutomated({ honeypot: "", startedAt: "abc" }, now)).toBe(true);
  });
  it("accepts a normal submission, with or without JavaScript", () => {
    const startedAt = String(now - MIN_FILL_MS);
    expect(looksAutomated({ honeypot: "", startedAt }, now)).toBe(false);
    expect(looksAutomated({ honeypot: "", startedAt: "" }, now)).toBe(false);
  });
});

it("limits each key separately and recovers after the window", () => {
  const allow = createRateLimiter(2, 1000);
  expect([allow("a", 0), allow("a", 1), allow("a", 2)]).toEqual([true, true, false]);
  expect(allow("b", 2)).toBe(true);
  expect(allow("a", 1001)).toBe(true);
});

describe("submitContact", () => {
  const form = (values: Record<string, string>) => {
    const data = new FormData();
    for (const [key, value] of Object.entries(values)) data.set(key, value);
    return data;
  };
  const load = async () => (await import("@/lib/contact/action")).submitContact;
  const configure = () => {
    vi.stubEnv("RESEND_API_KEY", "key");
    vi.stubEnv("CONTACT_TO_EMAIL", "to@example.com");
    vi.stubEnv("CONTACT_FROM_EMAIL", "from@example.com");
  };

  beforeEach(() => {
    vi.resetModules();
    vi.doMock("next/headers", () => ({
      headers: async () => new Headers({ "x-forwarded-for": "203.0.113.5, 10.0.0.1" }),
    }));
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => vi.restoreAllMocks());

  it("refuses when mail is not configured", async () => {
    const state = await (await load())({ status: "idle" }, form(valid));
    expect(state).toMatchObject({
      status: "error",
      message: expect.stringMatching(/not available/),
    });
  });

  it("sends a valid message with a reply address", async () => {
    configure();
    const fetchMock = vi.fn(async () => new Response("{}"));
    vi.stubGlobal("fetch", fetchMock);
    const state = await (await load())({ status: "idle" }, form(valid));
    expect(state.status).toBe("success");
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(init.body as string)).toMatchObject({
      to: ["to@example.com"],
      reply_to: "ada@example.com",
      subject: "[Website] Hello",
    });
  });

  it("returns field errors and keeps what was typed", async () => {
    configure();
    const state = await (
      await load()
    )({ status: "idle" }, form({ ...valid, email: "nope" }));
    expect(state.errors?.email).toMatch(/valid email/);
    expect(state.values?.message).toBe(valid.message);
  });

  it("reports a failed delivery instead of claiming success", async () => {
    configure();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("", { status: 500 })),
    );
    const state = await (await load())({ status: "idle" }, form(valid));
    expect(state).toMatchObject({ status: "error", values: valid });
  });

  it("stops the sixth message in an hour", async () => {
    configure();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("{}")),
    );
    const submit = await load();
    for (let i = 0; i < 5; i++) {
      expect((await submit({ status: "idle" }, form(valid))).status).toBe("success");
    }
    expect((await submit({ status: "idle" }, form(valid))).message).toMatch(
      /several messages/,
    );
  });
});
