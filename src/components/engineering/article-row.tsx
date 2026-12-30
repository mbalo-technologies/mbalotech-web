import Link from "next/link";
import { formatDate, labelFor } from "@/lib/utils/format";
import { articleCategories, type Article } from "@/types/article";

type ArticleRowProps = { article: Article; headingLevel?: "h2" | "h3" };

export function ArticleRow({ article, headingLevel: Heading = "h2" }: ArticleRowProps) {
  return (
    <li className="group relative grid gap-4 border-t py-8 md:grid-cols-[14rem_1fr] md:gap-10">
      <div className="text-muted font-mono text-[0.8125rem] leading-6">
        <p>
          <time dateTime={article.published}>{formatDate(article.published)}</time>
        </p>
        <p>{article.readingMinutes} min read</p>
      </div>
      <div>
        <p className="text-muted text-sm">
          {labelFor(articleCategories, article.category)}
        </p>
        <Heading className="mt-2 text-2xl font-semibold tracking-tight">
          <Link
            href={`/engineering/${article.slug}`}
            className="group-hover:text-accent-text transition-colors after:absolute after:inset-0"
          >
            {article.title}
          </Link>
        </Heading>
        <p className="text-muted mt-3 max-w-2xl leading-relaxed">{article.summary}</p>
      </div>
    </li>
  );
}
