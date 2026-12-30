import type { Project } from "@/types/project";

export type ProjectFilters = { query?: string; category?: string; technology?: string };

export function filterProjects(projects: Project[], filters: ProjectFilters): Project[] {
  const terms = (filters.query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  return projects.filter((project) => {
    if (filters.category && project.category !== filters.category) return false;
    if (filters.technology && !project.technologies.includes(filters.technology))
      return false;
    const text = [project.name, project.summary, ...project.technologies]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}

export function listTechnologies(projects: Project[]): string[] {
  return [...new Set(projects.flatMap((p) => p.technologies))].sort((a, b) =>
    a.localeCompare(b),
  );
}
