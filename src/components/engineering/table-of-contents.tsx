import type { Heading } from "@/lib/content/text";
import { cn } from "@/lib/utils/cn";

export function TableOfContents({ headings }: { headings: Heading[] }) {
  if (headings.length < 2) return null;
  const list = (
    <ul className="space-y-0.5 text-[0.9375rem]">
      {headings.map(({ id, text, depth }) => (
        <li key={id} className={cn(depth === 3 && "pl-4")}>
          <a
            href={`#${id}`}
            className="text-muted hover:text-foreground inline-block py-1.5 transition-colors"
          >
            {text}
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <nav aria-label="On this page">
      <details className="bg-surface border lg:hidden">
        <summary className="cursor-pointer px-5 py-3.5 font-medium">On this page</summary>
        <div className="border-t px-5 py-4">{list}</div>
      </details>
      <div className="sticky top-28 hidden max-h-[calc(100dvh-9rem)] overflow-y-auto border-l pl-6 lg:block">
        <p className="mb-3 text-[0.9375rem] font-medium">On this page</p>
        {list}
      </div>
    </nav>
  );
}
