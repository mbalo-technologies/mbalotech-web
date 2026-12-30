import { getArticle, getArticles } from "@/lib/content/articles";
import { socialCard } from "@/lib/seo/social-card";
import { labelFor } from "@/lib/utils/format";
import { articleCategories } from "@/types/article";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/engineering/[slug]/og">,
) {
  const entry = await getArticle((await params).slug);
  if (!entry) return new Response("Not found", { status: 404 });
  const { title, category } = entry.article;
  return socialCard({ title, detail: labelFor(articleCategories, category) });
}
