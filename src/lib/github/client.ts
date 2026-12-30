import "server-only";
import { z } from "zod";
import { env } from "@/config/env";
import { site } from "@/config/site";
import type { Project } from "@/types/project";
import { repositorySchema, repositoryToProject } from "./repositories";

const REVALIDATE_SECONDS = 3600;

/**
 * Projects from the GitHub organization. Never throws: if GitHub is down or rate limited,
 * the site falls back to the curated projects.
 */
export async function fetchGithubProjects(): Promise<Project[]> {
  if (env.GITHUB_SYNC === "off") return [];
  try {
    const response = await fetch(
      `https://api.github.com/orgs/${site.github.org}/repos?type=public&sort=pushed&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          ...(env.GITHUB_TOKEN ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` } : {}),
        },
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
    const repositories = z.array(repositorySchema).parse(await response.json());
    return repositories.map(repositoryToProject).filter((project) => project !== null);
  } catch (error) {
    console.warn("GitHub projects unavailable, using curated projects only.", error);
    return [];
  }
}
