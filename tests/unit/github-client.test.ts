import { afterEach, beforeEach, expect, it, vi } from "vitest";

const load = async () => (await import("@/lib/github/client")).fetchGithubProjects;
const respond = (status: number, body: unknown) =>
  vi.fn(async () => new Response(JSON.stringify(body), { status }));

beforeEach(() => {
  vi.resetModules();
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

const repository = {
  name: "kit",
  description: "Tools",
  html_url: "https://github.com/mbalo-technologies/kit",
  homepage: null,
  language: null,
  topics: ["developer-tools"],
  archived: false,
  fork: false,
};

it("returns tagged repositories and sends the token only to GitHub", async () => {
  vi.stubEnv("GITHUB_TOKEN", "secret");
  const fetchMock = respond(200, [
    repository,
    { ...repository, name: ".github", topics: [] },
  ]);
  vi.stubGlobal("fetch", fetchMock);
  expect((await (await load())()).map((p) => p.slug)).toEqual(["kit"]);
  const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
  expect(new URL(url).host).toBe("api.github.com");
  expect(init.headers).toMatchObject({ Authorization: "Bearer secret" });
});

it.each([
  ["a rate limit", respond(403, { message: "rate limited" })],
  ["an unexpected body", respond(200, { nope: true })],
  ["a network failure", vi.fn(async () => Promise.reject(new Error("offline")))],
])("falls back to no projects on %s", async (_name, fetchMock) => {
  vi.stubGlobal("fetch", fetchMock);
  expect(await (await load())()).toEqual([]);
  expect(console.warn).toHaveBeenCalled();
});

it("makes no request when switched off", async () => {
  vi.stubEnv("GITHUB_SYNC", "off");
  const fetchMock = respond(200, []);
  vi.stubGlobal("fetch", fetchMock);
  expect(await (await load())()).toEqual([]);
  expect(fetchMock).not.toHaveBeenCalled();
});
