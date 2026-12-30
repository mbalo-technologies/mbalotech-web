import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleRow } from "@/components/engineering/article-row";
import { DocumentLayout } from "@/components/layout/document-layout";
import { getArticle, getArticles } from "@/lib/content/articles";
import { Mdx } from "@/lib/content/mdx";
import { relatedArticles } from "@/lib/content/related";
import { extractHeadings } from "@/lib/content/text";
import { articleJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { formatDate, labelFor } from "@/lib/utils/format";
import { articleCategories } from "@/types/article";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/engineering/[slug]">) {
  const { slug } = await params;
  const entry = await getArticle(slug);
  if (!entry) return {};
  const { title, summary, published, category } = entry.article;
  return pageMetadata({
    title,
    description: summary,
    path: `/engineering/${slug}`,
    image: `/engineering/${slug}/og`,
    article: { publishedTime: published, section: labelFor(articleCategories, category) },
  });
}

export default async function ArticlePage({ params }: PageProps<"/engineering/[slug]">) {
  const { slug } = await params;
  const entry = await getArticle(slug);
  if (!entry) notFound();
  const { article, body } = entry;
  const related = relatedArticles(article, await getArticles());

  return (
    <article>
      <JsonLd data={articleJsonLd(article)} />
      <header className="border-b">
        <div className="sheet py-14 sm:py-20">
          <Link
            href="/engineering"
            className="text-muted hover:text-foreground inline-flex min-h-11 items-center gap-2"
          >
            <ArrowLeft aria-hidden className="size-4" /> Engineering journal
          </Link>
          <p className="text-accent-text mt-8">
            {labelFor(articleCategories, article.category)}
          </p>
          <h1 className="text-page mt-3 max-w-4xl font-semibold">{article.title}</h1>
          <p className="text-lead text-muted mt-6 max-w-2xl">{article.summary}</p>
          <p className="text-muted mt-8 font-mono text-[0.8125rem]">
            <time dateTime={article.published}>{formatDate(article.published)}</time>
            <span aria-hidden className="mx-3">
              /
            </span>
            {article.readingMinutes} min read
          </p>
        </div>
      </header>
      <DocumentLayout headings={extractHeadings(body)}>
        <Mdx source={body} />
      </DocumentLayout>
      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t">
          <div className="sheet py-16">
            <h2 id="related" className="mb-8 text-2xl font-semibold tracking-tight">
              Related articles
            </h2>
            <ul className="border-b">
              {related.map((item) => (
                <ArticleRow key={item.slug} article={item} headingLevel="h3" />
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
