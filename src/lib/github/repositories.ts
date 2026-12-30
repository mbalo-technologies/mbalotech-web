import {
  projectCategories,
  projectStatuses,
  type Project,
  type ProjectStatus,
} from "@/types/project";
import { z } from "zod";

export const repositorySchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  html_url: z.url(),
  homepage: z.string().nullable(),
  language: z.string().nullable(),
  topics: z.array(z.string()).default([]),
  archived: z.boolean(),
  fork: z.boolean(),
});

export type Repository = z.infer<typeof repositorySchema>;

/**
 * Turn a repository into a project. Only repositories tagged with one of our category topics
 * (for example "developer-tools") qualify, so publishing to the site is a deliberate choice.
 * A status topic such as "experimental" sets the status; archived repositories are Archived.
 */
export function repositoryToProject(repo: Repository): Project | null {
  const category = projectCategories.find((c) => repo.topics.includes(c.slug));
  if (repo.fork || !category || !repo.description) return null;

  const tagged = projectStatuses.find((s) => repo.topics.includes(s));
  const status: ProjectStatus = repo.archived ? "archived" : (tagged ?? "active");
  const demo = z.url({ protocol: /^https?$/ }).safeParse(repo.homepage);

  return {
    slug: repo.name.toLowerCase(),
    name: repo.name,
    summary: repo.description,
    category: category.slug,
    status,
    technologies: repo.language ? [repo.language] : [],
    github: repo.html_url,
    demo: demo.success ? demo.data : undefined,
    order: 1000,
    source: "github",
  };
}
