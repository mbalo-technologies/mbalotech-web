import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as given instead of adding the site name. */
  absoluteTitle?: boolean;
  /** Social image route. Defaults to the site-wide card. */
  image?: string;
  article?: { publishedTime: string; section: string };
};

export function pageMetadata(page: PageMetadata): Metadata {
  const title = page.absoluteTitle ? page.title : `${page.title} | ${site.name}`;
  const image = {
    url: page.image ?? "/og",
    width: 1200,
    height: 630,
    alt: `${page.title}. ${site.name}`,
  };
  const social = { title, description: page.description, images: [image] };
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      ...social,
      url: page.path,
      siteName: site.name,
      locale: "en_ZA",
      ...(page.article
        ? { type: "article", authors: [site.name], ...page.article }
        : { type: "website" }),
    },
    twitter: { ...social, card: "summary_large_image" },
  };
}
