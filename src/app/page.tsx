import { ArticleEmptyState } from "@/components/engineering/article-empty-state";
import { ArticleRow } from "@/components/engineering/article-row";
import { Closing } from "@/components/home/closing";
import { FocusAreas } from "@/components/home/focus-areas";
import { Hero } from "@/components/home/hero";
import { Philosophy } from "@/components/home/philosophy";
import { SectionHeading } from "@/components/home/section-heading";
import { ProjectEmptyState } from "@/components/projects/project-empty-state";
import { ProjectGrid } from "@/components/projects/project-grid";
import { site } from "@/config/site";
import { getArticles } from "@/lib/content/articles";
import { getProjects } from "@/lib/projects";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: site.title,
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

export default async function HomePage() {
  const [projects, articles] = await Promise.all([getProjects(), getArticles()]);
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <Hero />
      <FocusAreas />
      <section aria-labelledby="work" className="border-t">
        <div className="sheet py-20 sm:py-28">
          <SectionHeading
            id="work"
            title="Selected Work"
            description="A collection of software projects, experiments, and engineering explorations."
            link={{ href: "/projects", label: "All projects" }}
          />
          <div className="mt-14">
            {projects.length > 0 ? (
              <ProjectGrid projects={projects.slice(0, 4)} headingLevel="h3" />
            ) : (
              <ProjectEmptyState />
            )}
          </div>
        </div>
      </section>
      <Philosophy />
      <section aria-labelledby="notes" className="border-t">
        <div className="sheet py-20 sm:py-28">
          <SectionHeading
            id="notes"
            title="Engineering Notes"
            description="Ideas, experiments, technical discoveries, and lessons from building software."
            link={{ href: "/engineering", label: "Engineering journal" }}
          />
          <div className="mt-14">
            {articles.length > 0 ? (
              <ul className="border-b">
                {articles.slice(0, 3).map((article) => (
                  <ArticleRow key={article.slug} article={article} headingLevel="h3" />
                ))}
              </ul>
            ) : (
              <ArticleEmptyState />
            )}
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
