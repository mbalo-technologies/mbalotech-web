import "server-only";
import { cache } from "react";
import { articleFrontmatterSchema, type Article } from "@/types/article";
import { readContent } from "./files";
import { readingMinutes } from "./text";

const loadArticles = cache(async () => {
  const files = await readContent("engineering", articleFrontmatterSchema);
  return files
    .map(({ slug, data, body }) => {
      const { title, summary, category, published } = data;
      const article: Article = {
        slug,
        title,
        summary,
        category,
        published,
        readingMinutes: readingMinutes(body),
      };
      return { article, body };
    })
    .sort((a, b) => b.article.published.localeCompare(a.article.published));
});

/** Published articles, newest first. */
export async function getArticles(): Promise<Article[]> {
  return (await loadArticles()).map(({ article }) => article);
}

export async function getArticle(slug: string) {
  return (await loadArticles()).find(({ article }) => article.slug === slug) ?? null;
}
