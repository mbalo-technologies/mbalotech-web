import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { z } from "zod";

export type ContentKind = "projects" | "engineering";
export type ContentFile<T> = { slug: string; data: T; body: string };

/** CONTENT_DIR lets the test suite render fixtures without adding them to the site. */
const contentRoot = () =>
  process.env.CONTENT_DIR
    ? path.resolve(/* turbopackIgnore: true */ process.cwd(), process.env.CONTENT_DIR)
    : path.join(process.cwd(), "src/content");

/**
 * Read and validate every MDX file of one kind. Files starting with "_" are ignored, and
 * drafts are included only in development. Invalid front matter fails the build by design.
 */
export async function readContent<T extends { draft: boolean }>(
  kind: ContentKind,
  schema: z.ZodType<T>,
  root = contentRoot(),
): Promise<ContentFile<T>[]> {
  const directory = path.join(root, kind);
  let names: string[];
  try {
    names = await fs.readdir(directory);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  const files = await Promise.all(
    names
      .filter((name) => name.endsWith(".mdx") && !name.startsWith("_"))
      .map(async (name) => {
        const { data, content } = matter(
          await fs.readFile(path.join(directory, name), "utf8"),
        );
        const parsed = schema.safeParse(data);
        if (!parsed.success) {
          const issues = parsed.error.issues
            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
            .join("; ");
          throw new Error(`Invalid front matter in ${kind}/${name}: ${issues}`);
        }
        return { slug: name.replace(/\.mdx$/, ""), data: parsed.data, body: content };
      }),
  );

  return files.filter(
    (file) => !file.data.draft || process.env.NODE_ENV === "development",
  );
}
