import { z } from "zod";

export const projectCategories = [
  { slug: "backend-engineering", label: "Backend Engineering" },
  { slug: "systems-programming", label: "Systems Programming" },
  { slug: "financial-technology", label: "Financial Technology" },
  { slug: "cloud-infrastructure", label: "Cloud & Infrastructure" },
  { slug: "computer-graphics", label: "Computer Graphics" },
  { slug: "developer-tools", label: "Developer Tools" },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]["slug"];

export const projectStatuses = [
  "active",
  "experimental",
  "maintained",
  "archived",
] as const;
export type ProjectStatus = (typeof projectStatuses)[number];

export const projectStatusLabels: Record<ProjectStatus, string> = {
  active: "Active",
  experimental: "Experimental",
  maintained: "Maintained",
  archived: "Archived",
};

export const projectFrontmatterSchema = z.object({
  name: z.string().min(1),
  summary: z.string().min(1).max(240),
  category: z.enum(projectCategories.map((c) => c.slug)),
  status: z.enum(projectStatuses),
  technologies: z.array(z.string().min(1)).min(1),
  github: z.url().optional(),
  demo: z.url().optional(),
  /** Path under /public, with alternative text. */
  image: z.object({ src: z.string().startsWith("/"), alt: z.string().min(1) }).optional(),
  /** Lower numbers come first. */
  order: z.number().default(100),
  draft: z.boolean().default(false),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

export type Project = Omit<ProjectFrontmatter, "draft"> & {
  slug: string;
  /** Curated projects have a written case study; GitHub projects have repository metadata only. */
  source: "curated" | "github";
};
