import type { Article } from "@/types/article";

export type ArticleFilters = { query?: string; category?: string };

export function filterArticles(articles: Article[], filters: ArticleFilters): Article[] {
  const terms = (filters.query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  return articles.filter((article) => {
    if (filters.category && article.category !== filters.category) return false;
    const text = `${article.title} ${article.summary}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}
