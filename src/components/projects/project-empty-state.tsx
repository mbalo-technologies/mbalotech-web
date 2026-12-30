import { GithubIcon } from "@/components/brand/github-icon";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { site } from "@/config/site";

export function ProjectEmptyState() {
  return (
    <EmptyState
      title="No projects published yet"
      action={
        <Button asChild variant="outline">
          <a href={site.github.url}>
            <GithubIcon className="size-4" /> Follow on GitHub
          </a>
        </Button>
      }
    >
      <p>Projects appear here once there is working code to show.</p>
    </EmptyState>
  );
}
