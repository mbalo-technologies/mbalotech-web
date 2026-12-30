import Link from "next/link";
import { GithubIcon } from "@/components/brand/github-icon";
import { Logo, Monogram } from "@/components/brand/logo";
import { site } from "@/config/site";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="bg-background/90 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="sheet flex h-16 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label={`${site.name}, home`}>
          <Logo className="hidden h-9 sm:block" />
          <Monogram className="h-8 sm:hidden" />
        </Link>
        <div className="flex h-full items-center gap-1 md:gap-4">
          <nav aria-label="Main" className="hidden h-full md:block">
            <NavLinks />
          </nav>
          <div className="-mr-3 flex items-center">
            <ThemeToggle />
            <a
              href={site.github.url}
              className="text-muted hover:text-foreground grid size-11 place-items-center transition-colors"
            >
              <GithubIcon />
              <span className="sr-only">{site.name} on GitHub</span>
            </a>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
