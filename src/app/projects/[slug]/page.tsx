import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GithubIcon } from "@/components/brand/github-icon";
import { DocumentLayout } from "@/components/layout/document-layout";
import { ProjectStatus } from "@/components/projects/project-status";
import { Button } from "@/components/ui/button";
import { Mdx } from "@/lib/content/mdx";
import { extractHeadings } from "@/lib/content/text";
import { getProject, getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo/metadata";
import { labelFor } from "@/lib/utils/format";
import { projectCategories } from "@/types/project";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const entry = await getProject(slug);
  if (!entry) return {};
  return pageMetadata({
    title: entry.project.name,
    description: entry.project.summary,
    path: `/projects/${slug}`,
    image: `/projects/${slug}/og`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const entry = await getProject(slug);
  if (!entry) notFound();
  const { project, body } = entry;

  return (
    <article>
      <header className="border-b">
        <div className="sheet py-14 sm:py-20">
          <Link
            href="/projects"
            className="text-muted hover:text-foreground inline-flex min-h-11 items-center gap-2"
          >
            <ArrowLeft aria-hidden className="size-4" /> Projects
          </Link>
          <h1 className="text-page mt-8 max-w-4xl font-semibold">{project.name}</h1>
          <p className="text-lead text-muted mt-6 max-w-2xl">{project.summary}</p>
          {(project.github || project.demo) && (
            <div className="mt-9 flex flex-wrap gap-3">
              {project.github && (
                <Button asChild>
                  <a href={project.github}>
                    <GithubIcon className="size-4" /> View source
                  </a>
                </Button>
              )}
              {project.demo && (
                <Button asChild variant="outline">
                  <a href={project.demo}>
                    Live demo <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </Button>
              )}
            </div>
          )}
          <dl className="mt-12 grid gap-x-12 gap-y-6 border-t pt-8 sm:grid-cols-[auto_auto_1fr]">
            <div>
              <dt className="text-muted text-sm">Status</dt>
              <dd className="mt-1.5">
                <ProjectStatus status={project.status} />
              </dd>
            </div>
            <div>
              <dt className="text-muted text-sm">Category</dt>
              <dd className="mt-1.5">{labelFor(projectCategories, project.category)}</dd>
            </div>
            {project.technologies.length > 0 && (
              <div>
                <dt className="text-muted text-sm">Technology</dt>
                <dd className="mt-1.5 font-mono text-[0.875rem] leading-6">
                  {project.technologies.join(", ")}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </header>
      {project.image && (
        <div className="sheet pt-14">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={1600}
            height={900}
            priority
            className="h-auto w-full border"
          />
        </div>
      )}
      {body ? (
        <DocumentLayout headings={extractHeadings(body)}>
          <Mdx source={body} />
        </DocumentLayout>
      ) : (
        <p className="sheet text-lead text-muted py-16">
          There is no case study for this project yet. The repository has the code and its
          documentation.
        </p>
      )}
    </article>
  );
}
