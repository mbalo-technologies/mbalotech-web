import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroDrawing } from "./hero-drawing";

export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="sheet grid items-center gap-12 py-16 lg:min-h-[min(46rem,calc(100dvh-4rem))] lg:grid-cols-[1.3fr_1fr] lg:gap-8 lg:py-12">
        <div>
          <p className="text-accent-text font-mono text-sm uppercase">
            Independent software engineering
          </p>
          <h1 className="text-hero mt-6 font-semibold">
            <span className="whitespace-nowrap">Engineering Ideas</span>{" "}
            <span className="block">Into Reality.</span>
          </h1>
          <p className="text-lead text-muted mt-7 max-w-xl">
            We design, build, and explore reliable software systems through engineering
            discipline, innovation, and continuous learning.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild>
              <Link href="/projects">
                Explore Projects <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="#approach">Our Engineering Approach</Link>
            </Button>
          </div>
        </div>
        <HeroDrawing className="mx-auto w-full max-w-md lg:max-w-none" />
      </div>
    </section>
  );
}
