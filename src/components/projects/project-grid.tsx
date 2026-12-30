import { cn } from "@/lib/utils/cn";
import type { Project } from "@/types/project";
import { ProjectCard } from "./project-card";

type ProjectGridProps = { projects: Project[]; headingLevel?: "h2" | "h3" };

export function ProjectGrid({ projects, headingLevel }: ProjectGridProps) {
  return (
    <ul className={cn("grid gap-6", projects.length > 1 && "md:grid-cols-2")}>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
