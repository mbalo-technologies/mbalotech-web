import Link from "next/link";
import { GithubIcon } from "@/components/brand/github-icon";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

export function Closing() {
  return (
    <section aria-labelledby="closing" className="band-navy relative overflow-hidden">
      {/* The logo's diagonal, drawn at the scale of the page. */}
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="absolute top-0 right-0 hidden h-full w-auto md:block"
      >
        <path d="M400 0V130L130 400H-60L340 0Z" fill="none" stroke="var(--line)" />
        <path d="M400 210V330L330 400H210Z" fill="var(--accent)" />
      </svg>
      <div className="sheet relative py-24 sm:py-32">
        <h2 id="closing" className="text-page max-w-2xl font-semibold">
          Let&apos;s Build Something Meaningful.
        </h2>
        <p className="text-lead text-muted mt-6 max-w-lg">
          Explore our work, follow our engineering journey, or get in touch.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <a href={site.github.url}>
              <GithubIcon className="size-4" /> Explore GitHub
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">Get In Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
