import { z } from "zod";

export const articleCategories = [
  { slug: "software-architecture", label: "Software Architecture" },
  { slug: "systems-programming", label: "Systems Programming" },
  { slug: "distributed-systems", label: "Distributed Systems" },
  { slug: "financial-technology", label: "Financial Technology" },
  { slug: "performance-engineering", label: "Performance Engineering" },
  { slug: "computer-graphics", label: "Computer Graphics" },
  { slug: "developer-tools", label: "Developer Tools" },
] as const;

export type ArticleCategory = (typeof articleCategories)[number]["slug"];

export const articleFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1).max(240),
  category: z.enum(articleCategories.map((c) => c.slug)),
  /** YYYY-MM-DD. Unquoted YAML dates arrive as Date objects. */
  published: z.preprocess(
    (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
    z.iso.date(),
  ),
  draft: z.boolean().default(false),
});

export type Article = Omit<z.infer<typeof articleFrontmatterSchema>, "draft"> & {
  slug: string;
  readingMinutes: number;
};
