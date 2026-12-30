import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { navigation, site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="sheet grid gap-12 py-14 md:grid-cols-[1fr_auto] md:py-16">
        <div>
          <Logo className="h-10" title={site.name} />
          <p className="text-muted mt-5">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 sm:grid-cols-3">
            {[...navigation, { label: "GitHub", href: site.github.url }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted hover:text-foreground inline-flex min-h-11 items-center transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t">
        <div className="sheet text-muted flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-sm">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
