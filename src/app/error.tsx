"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

type ErrorPageProps = { error: Error & { digest?: string }; reset: () => void };

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="sheet py-24 sm:py-36">
      <h1 className="text-page max-w-3xl font-semibold">
        This page could not be loaded.
      </h1>
      <p className="text-lead text-muted mt-6 max-w-xl">
        Something failed on our side. Try again, and if it keeps happening, come back
        later.
      </p>
      {error.digest && (
        <p className="text-muted mt-4 font-mono text-sm">Reference: {error.digest}</p>
      )}
      <Button onClick={reset} className="mt-10">
        Try again
      </Button>
    </div>
  );
}
