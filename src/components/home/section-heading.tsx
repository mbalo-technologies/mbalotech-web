import { ArrowRight } from "lucide-react";
import Link from "next/link";

type SectionHeadingProps = {
  id: string;
  title: string;
  description: string;
  link?: { href: string; label: string };
};

export function SectionHeading({ id, title, description, link }: SectionHeadingProps) {
  return (
    <div className="reveal flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
      <div>
        <h2 id={id} className="text-section font-semibold">
          {title}
        </h2>
        <p className="text-lead text-muted mt-4 max-w-xl">{description}</p>
      </div>
      {link && (
        <Link
          href={link.href}
          className="text-accent-text inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline"
        >
          {link.label} <ArrowRight aria-hidden className="size-4" />
        </Link>
      )}
    </div>
  );
}
