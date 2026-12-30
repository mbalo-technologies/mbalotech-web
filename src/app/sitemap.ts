import type { MetadataRoute } from "next";
import { navigation, site } from "@/config/site";
import { getArticles } from "@/lib/content/articles";
import { getProjects } from "@/lib/projects";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([getProjects(), getArticles()]);
  return [
    ...navigation.map(({ href }) => ({ url: `${site.url}${href === "/" ? "" : href}` })),
    ...projects.map(({ slug }) => ({ url: `${site.url}/projects/${slug}` })),
    ...articles.map(({ slug, published }) => ({
      url: `${site.url}/engineering/${slug}`,
      lastModified: published,
    })),
  ];
}
