import { EmptyState } from "@/components/ui/empty-state";

export function ArticleEmptyState() {
  return (
    <EmptyState title="The first note is still being written">
      <p>
        Articles appear here as experiments and projects produce something worth sharing.
      </p>
    </EmptyState>
  );
}
