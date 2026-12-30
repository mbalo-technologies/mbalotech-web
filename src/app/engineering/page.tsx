import { Suspense } from "react";
import { ArticleEmptyState } from "@/components/engineering/article-empty-state";
import { ArticleExplorer } from "@/components/engineering/article-explorer";
import { ArticleRow } from "@/components/engineering/article-row";
import { PageHeader } from "@/components/layout/page-header";
import { getArticles } from "@/lib/content/articles";
import { pageMetadata } from "@/lib/seo/metadata";
import { articleCategories } from "@/types/article";

const title = "Engineering Journal";
const description =
  "Notes on software engineering, systems design, experimentation, and continuous learning.";

export const metadata = pageMetadata({ title, description, path: "/engineering" });

export default async function EngineeringPage() {
  const articles = await getArticles();
  return (
    <>
      <PageHeader title={title} description={description} />
      <div className="sheet py-14 sm:py-20">
        {articles.length === 0 ? (
          <>
            <ArticleEmptyState />
            <section
              aria-labelledby="topics"
              className="mt-16 grid gap-6 md:grid-cols-[14rem_1fr]"
            >
              <h2 id="topics" className="text-xl font-semibold tracking-tight">
                Topics we plan to cover
              </h2>
              <ul className="grid gap-x-10 border-b sm:grid-cols-2">
                {articleCategories.map(({ slug, label }) => (
                  <li key={slug} className="text-muted border-t py-4">
                    {label}
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          <Suspense
            fallback={
              <ul className="border-b">
                {articles.map((article) => (
                  <ArticleRow key={article.slug} article={article} />
                ))}
              </ul>
            }
          >
            <ArticleExplorer articles={articles} />
          </Suspense>
        )}
      </div>
    </>
  );
}
