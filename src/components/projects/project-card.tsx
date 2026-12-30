import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { GithubIcon } from "@/components/brand/github-icon";
import { labelFor } from "@/lib/utils/format";
import { projectCategories, type Project } from "@/types/project";
import { ProjectStatus } from "./project-status";

type ProjectCardProps = { project: Project; headingLevel?: "h2" | "h3" };

export function ProjectCard({ project, headingLevel: Heading = "h2" }: ProjectCardProps) {
  const { slug, name, summary, category, status, technologies, github, demo, image } =
    project;
  return (
    <article className="wedge bg-background hover:border-line-strong relative flex h-full flex-col border transition-colors">
      {image && (
        <div className="bg-surface relative aspect-video border-b">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="text-muted text-sm">{labelFor(projectCategories, category)}</p>
          <ProjectStatus status={status} />
        </div>
        <Heading className="mt-10 text-2xl font-semibold tracking-tight">
          {/* The link's hit area covers the card; other links sit above it. */}
          <Link href={`/projects/${slug}`} className="after:absolute after:inset-0">
            {name}
          </Link>
        </Heading>
        <p className="text-muted mt-3 leading-relaxed">{summary}</p>
        {technologies.length > 0 && (
          <ul
            aria-label="Technologies"
            className="text-muted mt-7 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.8125rem]"
          >
            {technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}
        {(github || demo) && (
          <div className="relative z-10 mt-auto flex w-fit gap-6 pt-7">
            {github && (
              <a
                href={github}
                className="hover:text-accent-text inline-flex min-h-11 items-center gap-2 text-sm font-medium"
              >
                <GithubIcon className="size-4" /> Source{" "}
                <span className="sr-only">code for {name}</span>
              </a>
            )}
            {demo && (
              <a
                href={demo}
                className="hover:text-accent-text inline-flex min-h-11 items-center gap-1.5 text-sm font-medium"
              >
                Live demo <span className="sr-only">of {name}</span>
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
