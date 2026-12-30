import GithubSlugger from "github-slugger";

const WORDS_PER_MINUTE = 220;

export type Heading = { id: string; text: string; depth: 2 | 3 };

const withoutCode = (source: string) => source.replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, "");

export function readingMinutes(source: string): number {
  const words = withoutCode(source)
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/** Level 2 and 3 headings, with the same ids rehype-slug gives them. */
export function extractHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  for (const match of withoutCode(source).matchAll(/^(#{1,6})\s+(.+?)\s*#*$/gm)) {
    const text = match[2]!.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "");
    // Slug every level so that repeated headings are numbered the same way.
    const id = slugger.slug(text);
    const depth = match[1]!.length;
    if (depth === 2 || depth === 3) headings.push({ id, text, depth });
  }
  return headings;
}
