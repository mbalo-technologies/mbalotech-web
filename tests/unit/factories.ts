import type { Article } from "@/types/article";
import type { Project } from "@/types/project";

export const project = (overrides: Partial<Project> = {}): Project => ({
  slug: "sample",
  name: "Sample",
  summary: "A sample project",
  category: "developer-tools",
  status: "active",
  technologies: ["TypeScript"],
  order: 100,
  source: "curated",
  ...overrides,
});

export const article = (overrides: Partial<Article> = {}): Article => ({
  slug: "sample",
  title: "Sample article",
  summary: "About samples",
  category: "software-architecture",
  published: "2026-01-01",
  readingMinutes: 1,
  ...overrides,
});
