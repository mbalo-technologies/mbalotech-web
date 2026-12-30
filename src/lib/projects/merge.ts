import type { Project } from "@/types/project";

const repoKey = (url?: string) => url?.toLowerCase().replace(/(\.git)?\/*$/, "");

/** Combine both sources. A curated case study wins over the GitHub entry for the same repo. */
export function mergeProjects(curated: Project[], github: Project[]): Project[] {
  const repos = new Set(curated.map((p) => repoKey(p.github)).filter(Boolean));
  const slugs = new Set(curated.map((p) => p.slug));
  const extra = github.filter((p) => !repos.has(repoKey(p.github)) && !slugs.has(p.slug));
  return [...curated, ...extra].sort((a, b) => a.order - b.order);
}
