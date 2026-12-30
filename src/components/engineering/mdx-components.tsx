import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import { LayerDiagram } from "./layer-diagram";

function MdxLink({ href = "", ...props }: ComponentProps<"a">) {
  return href.startsWith("/") ? (
    <Link href={href} {...props} />
  ) : (
    <a href={href} {...props} />
  );
}

/** Wide tables scroll inside their own focusable region instead of the page. */
function MdxTable(props: ComponentProps<"table">) {
  return (
    <div role="region" aria-label="Table" tabIndex={0} className="overflow-x-auto border">
      <table
        className="[&_th]:text-foreground w-full text-left text-[0.9375rem] [&_td]:border-t [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_th]:px-4 [&_th]:py-3 [&_th]:font-semibold"
        {...props}
      />
    </div>
  );
}

/** Everything available inside project and article MDX. */
export const mdxComponents: MDXComponents = {
  a: MdxLink,
  table: MdxTable,
  Image: (props: ImageProps) => <Image {...props} alt={props.alt} />,
  LayerDiagram,
};
