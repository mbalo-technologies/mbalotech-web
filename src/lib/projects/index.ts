import "server-only";
import { cache } from "react";
import { readContent } from "@/lib/content/files";
import { fetchGithubProjects } from "@/lib/github/client";
import { projectFrontmatterSchema, type Project } from "@/types/project";
import { mergeProjects } from "./merge";

const loadProjects = cache(async () => {
  const [files, github] = await Promise.all([
    readContent("projects", projectFrontmatterSchema),
    fetchGithubProjects(),
  ]);
  const bodies = new Map(files.map((file) => [file.slug, file.body]));
  const curated = files.map(({ slug, data }): Project => {
    const { draft, ...rest } = data;
    return { ...rest, slug, source: "curated" };
  });
  return { projects: mergeProjects(curated, github), bodies };
});

export async function getProjects(): Promise<Project[]> {
  return (await loadProjects()).projects;
}

/** A project and its case study. GitHub-only projects have no body. */
export async function getProject(slug: string) {
  const { projects, bodies } = await loadProjects();
  const project = projects.find((p) => p.slug === slug);
  return project ? { project, body: bodies.get(slug) ?? null } : null;
}
