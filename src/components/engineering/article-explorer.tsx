"use client";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  CategoryFilter,
  countBy,
  SearchField,
  useUrlFilters,
} from "@/components/ui/filter-bar";
import { filterArticles } from "@/lib/content/filter";
import { articleCategories, type Article } from "@/types/article";
import { ArticleRow } from "./article-row";

export function ArticleExplorer({ articles }: { articles: Article[] }) {
  const { get, set } = useUrlFilters();
  const query = get("q");
  const category = get("category");
  const results = filterArticles(articles, { query, category });

  return (
    <div>
      <div className="flex flex-col gap-6">
        <SearchField label="Search articles" value={query} onChange={(q) => set({ q })} />
        <CategoryFilter
          options={articleCategories}
          counts={countBy(articles.map((a) => a.category))}
          value={category}
          onChange={(slug) => set({ category: slug })}
        />
      </div>
      <p role="status" className="text-muted mt-10 mb-5 font-mono text-[0.8125rem]">
        {results.length} {results.length === 1 ? "article" : "articles"}
      </p>
      {results.length > 0 ? (
        <ul className="border-b">
          {results.map((article) => (
            <ArticleRow key={article.slug} article={article} />
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No articles match"
          action={
            <Button variant="outline" onClick={() => set({ q: "", category: "" })}>
              Clear filters
            </Button>
          }
        >
          <p>Try a different search, or clear the filters to see everything.</p>
        </EmptyState>
      )}
    </div>
  );
}
