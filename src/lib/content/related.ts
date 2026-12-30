import type { Article } from "@/types/article";

/** Other articles in the same category, keeping the given (newest first) order. */
export function relatedArticles(current: Article, all: Article[], limit = 3): Article[] {
  return all
    .filter((a) => a.slug !== current.slug && a.category === current.category)
    .slice(0, limit);
}
