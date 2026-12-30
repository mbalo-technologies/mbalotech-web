import { projectStatusLabels, type ProjectStatus as Status } from "@/types/project";

/** Status mark built from the logo's diagonal. The label carries the meaning, not the shape. */
const marks: Record<Status, string> = {
  active: "fill-accent-text",
  maintained: "fill-foreground",
  experimental: "fill-none stroke-accent-text",
  archived: "fill-none stroke-muted",
};

export function ProjectStatus({ status }: { status: Status }) {
  return (
    <span className="text-foreground inline-flex items-center gap-2 font-mono text-[0.8125rem]">
      <svg aria-hidden viewBox="0 0 12 12" className="size-3">
        <path d="M5 1H11L7 11H1Z" strokeWidth={1.5} className={marks[status]} />
      </svg>
      {projectStatusLabels[status]}
    </span>
  );
}
