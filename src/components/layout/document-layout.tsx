import type { ReactNode } from "react";
import { TableOfContents } from "@/components/engineering/table-of-contents";
import type { Heading } from "@/lib/content/text";

/** Shared reading layout for case studies and articles. */
export function DocumentLayout(props: { headings: Heading[]; children: ReactNode }) {
  return (
    <div className="sheet grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
      <aside className="lg:order-2">
        <TableOfContents headings={props.headings} />
      </aside>
      <div className="prose max-w-3xl min-w-0">{props.children}</div>
    </div>
  );
}
