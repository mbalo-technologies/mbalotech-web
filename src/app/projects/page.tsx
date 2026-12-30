import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectEmptyState } from "@/components/projects/project-empty-state";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { ProjectGrid } from "@/components/projects/project-grid";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

const title = "Projects & Experiments";
const description =
  "Software projects, technical experiments, and engineering explorations.";

export const metadata = pageMetadata({ title, description, path: "/projects" });

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader title={title} description={description} />
      <div className="sheet py-14 sm:py-20">
        {projects.length === 0 ? (
          <ProjectEmptyState />
        ) : (
          // The fallback is the full list, so it is present in the static HTML.
          <Suspense fallback={<ProjectGrid projects={projects} />}>
            <ProjectExplorer projects={projects} />
          </Suspense>
        )}
      </div>
    </>
  );
}
