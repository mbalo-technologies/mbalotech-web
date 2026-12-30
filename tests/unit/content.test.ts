import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { readContent } from "@/lib/content/files";
import { filterArticles } from "@/lib/content/filter";
import { relatedArticles } from "@/lib/content/related";
import { extractHeadings, readingMinutes } from "@/lib/content/text";
import { formatDate } from "@/lib/utils/format";
import { articleFrontmatterSchema } from "@/types/article";
import { projectFrontmatterSchema } from "@/types/project";
import { article } from "./factories";

const fixtures = path.resolve("tests/fixtures/content");

describe("readContent", () => {
  it("accepts everything the site publishes", async () => {
    const root = path.resolve("src/content");
    const projects = await readContent("projects", projectFrontmatterSchema, root);
    expect(projects.map((p) => p.slug)).toContain("budgetflow");
    const articles = await readContent("engineering", articleFrontmatterSchema, root);
    expect(articles.some((a) => a.slug.startsWith("_"))).toBe(false);
  });

  it("leaves out drafts and normalises dates", async () => {
    const files = await readContent("engineering", articleFrontmatterSchema, fixtures);
    expect(files.map((f) => f.slug)).not.toContain("fixture-draft");
    expect(files.find((f) => f.slug === "fixture-memory")?.data.published).toBe(
      "2026-02-10",
    );
  });

  it("treats a missing folder as empty", async () => {
    expect(
      await readContent("projects", projectFrontmatterSchema, "/nonexistent"),
    ).toEqual([]);
  });

  it("names the file and field when front matter is invalid", async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "content-"));
    await fs.mkdir(path.join(root, "projects"));
    await fs.writeFile(path.join(root, "projects/bad.mdx"), "---\nname: Bad\n---\n");
    await expect(readContent("projects", projectFrontmatterSchema, root)).rejects.toThrow(
      /projects\/bad\.mdx.*summary/,
    );
    await fs.rm(root, { recursive: true });
  });
});

describe("readingMinutes", () => {
  it("rounds up and never returns zero", () => {
    expect(readingMinutes("")).toBe(1);
    expect(readingMinutes("word ".repeat(221))).toBe(2);
  });

  it("ignores code blocks", () => {
    expect(readingMinutes("Short.\n\n```ts\n" + "x ".repeat(2000) + "\n```\n")).toBe(1);
  });
});

describe("extractHeadings", () => {
  it("lists level 2 and 3 headings, skipping code", () => {
    const source =
      "# Title\n\n## Using `Map`\n\n```sh\n## comment\n```\n\n### Why?\n\n#### Deep";
    expect(extractHeadings(source)).toEqual([
      { id: "using-map", text: "Using Map", depth: 2 },
      { id: "why", text: "Why?", depth: 3 },
    ]);
  });

  it("numbers repeated headings the way rehype-slug does", () => {
    expect(extractHeadings("## Notes\n\n## Notes").map((h) => h.id)).toEqual([
      "notes",
      "notes-1",
    ]);
  });
});

it("filters articles by category and words", () => {
  const a = article({
    slug: "a",
    title: "Queue design",
    category: "distributed-systems",
  });
  const b = article({ slug: "b", title: "Queue costs" });
  expect(filterArticles([a, b], { query: "queue" })).toHaveLength(2);
  expect(
    filterArticles([a, b], { query: "queue", category: "distributed-systems" }),
  ).toEqual([a]);
});

it("relates other articles in the same category", () => {
  const [a, b] = [article({ slug: "a" }), article({ slug: "b" })];
  const c = article({ slug: "c", category: "computer-graphics" });
  expect(relatedArticles(a, [a, b, c])).toEqual([b]);
});

it("formats dates without shifting the day", () => {
  expect(formatDate("2026-02-10")).toBe("10 February 2026");
});
