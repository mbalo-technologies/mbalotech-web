import { describe, expect, it } from "vitest";
import { repositoryToProject, type Repository } from "@/lib/github/repositories";
import { filterProjects, listTechnologies } from "@/lib/projects/filter";
import { mergeProjects } from "@/lib/projects/merge";
import { project } from "./factories";

const tracer = project({
  slug: "tracer",
  name: "Ray Tracer",
  summary: "Renders spheres",
  category: "computer-graphics",
  technologies: ["Rust"],
});
const cli = project({ slug: "cli", name: "CLI", technologies: ["TypeScript", "Rust"] });

describe("filterProjects", () => {
  it("returns everything without filters", () => {
    expect(filterProjects([tracer, cli], {})).toEqual([tracer, cli]);
  });

  it("combines category and technology", () => {
    const filters = { category: "computer-graphics", technology: "Rust" };
    expect(filterProjects([tracer, cli], filters)).toEqual([tracer]);
    expect(
      filterProjects([tracer, cli], { ...filters, technology: "TypeScript" }),
    ).toEqual([]);
  });

  it("matches every search word in any order, ignoring case", () => {
    expect(filterProjects([tracer, cli], { query: "  spheres RAY " })).toEqual([tracer]);
    expect(filterProjects([tracer, cli], { query: "ray nothing" })).toEqual([]);
  });
});

it("lists each technology once, alphabetically", () => {
  expect(listTechnologies([cli, tracer])).toEqual(["Rust", "TypeScript"]);
});

const repo = (overrides: Partial<Repository> = {}): Repository => ({
  name: "Toolkit",
  description: "Useful tools",
  html_url: "https://github.com/mbalo-technologies/Toolkit",
  homepage: "",
  language: "Go",
  topics: ["developer-tools"],
  archived: false,
  fork: false,
  ...overrides,
});

describe("repositoryToProject", () => {
  it("maps a tagged repository", () => {
    expect(repositoryToProject(repo())).toMatchObject({
      slug: "toolkit",
      name: "Toolkit",
      category: "developer-tools",
      status: "active",
      technologies: ["Go"],
      demo: undefined,
      source: "github",
    });
  });

  it("skips forks and repositories without a category or description", () => {
    expect(repositoryToProject(repo({ fork: true }))).toBeNull();
    expect(repositoryToProject(repo({ topics: ["misc"] }))).toBeNull();
    expect(repositoryToProject(repo({ description: null }))).toBeNull();
  });

  it("reads the status from topics, and archived always wins", () => {
    const topics = ["developer-tools", "experimental"];
    expect(repositoryToProject(repo({ topics }))?.status).toBe("experimental");
    expect(repositoryToProject(repo({ topics, archived: true }))?.status).toBe(
      "archived",
    );
  });

  it("only accepts web addresses as demos", () => {
    const demo = (homepage: string) => repositoryToProject(repo({ homepage }))?.demo;
    expect(demo("https://example.com")).toBe("https://example.com");
    expect(demo("javascript:alert(1)")).toBeUndefined();
  });
});

it("prefers the curated entry when both sources describe the same repository", () => {
  const curated = project({
    slug: "kit",
    github: "https://github.com/mbalo-technologies/toolkit/",
  });
  const github = repositoryToProject(repo())!;
  const other = repositoryToProject(
    repo({ name: "Other", html_url: "https://github.com/x/other" }),
  )!;
  expect(mergeProjects([curated], [other, github]).map((p) => p.slug)).toEqual([
    "kit",
    "other",
  ]);
});
