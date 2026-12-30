import { site } from "@/config/site";
import type { Article } from "@/types/article";

type Thing = Record<string, unknown>;

const organizationId = `${site.url}/#organization`;

export const organizationJsonLd: Thing = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/icons/icon-512.png`,
  founder: { "@type": "Person", name: site.founder },
  location: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cape Town",
      addressCountry: "ZA",
    },
  },
  sameAs: [site.github.url],
};

export const websiteJsonLd: Thing = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  publisher: { "@id": organizationId },
};

export function articleJsonLd(article: Article): Thing {
  const url = `${site.url}/engineering/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    datePublished: article.published,
    url,
    mainEntityOfPage: url,
    image: `${url}/og`,
    author: { "@id": organizationId, "@type": "Organization", name: site.name },
    publisher: { "@id": organizationId, "@type": "Organization", name: site.name },
  };
}

export function JsonLd({ data }: { data: Thing }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops content from closing the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
