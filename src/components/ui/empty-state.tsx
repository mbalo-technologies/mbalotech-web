import type { ReactNode } from "react";

type EmptyStateProps = { title: string; children: ReactNode; action?: ReactNode };

/** An empty drawing frame, used wherever there is nothing to list yet. */
export function EmptyState({ title, children, action }: EmptyStateProps) {
  return (
    <div className="relative border px-6 py-14 sm:px-12 sm:py-20">
      <svg
        aria-hidden
        className="text-line absolute inset-0 size-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <path
          d="M0 0 100 100M100 0 0 100"
          stroke="currentColor"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="bg-background relative mx-auto max-w-lg border p-6 text-center sm:p-8">
        <p className="text-xl font-semibold tracking-tight">{title}</p>
        <div className="text-muted mt-3">{children}</div>
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    </div>
  );
}
