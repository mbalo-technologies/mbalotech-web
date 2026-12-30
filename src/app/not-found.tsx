import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found | Mbalo Technologies" };

export default function NotFound() {
  return (
    <div className="sheet py-24 sm:py-36">
      <p className="text-accent-text font-mono">404</p>
      <h1 className="text-page mt-5 max-w-3xl font-semibold">
        This page does not exist.
      </h1>
      <p className="text-lead text-muted mt-6 max-w-xl">
        The address may be mistyped, or the page may have moved.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href="/">Go to the homepage</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/projects">See projects</Link>
        </Button>
      </div>
    </div>
  );
}
