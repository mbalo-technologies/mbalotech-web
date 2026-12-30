import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHeader } from "@/components/layout/page-header";
import { getContactConfig } from "@/config/env";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils/cn";

const description =
  "Interested in discussing software engineering, collaboration, or technical ideas?";

export const metadata = pageMetadata({ title: "Contact", description, path: "/contact" });

export default function ContactPage() {
  const formEnabled = getContactConfig() !== null;
  const link =
    "inline-flex min-h-11 items-center gap-2 text-xl font-medium tracking-tight underline-offset-4 hover:text-accent-text hover:underline";
  return (
    <>
      <PageHeader title="Let's Connect." description={description} />
      <div
        className={cn(
          "sheet py-14 sm:py-20",
          formEnabled && "grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24",
        )}
      >
        {formEnabled && (
          <section aria-labelledby="message-title">
            <h2 id="message-title" className="mb-8 text-2xl font-semibold tracking-tight">
              Send a message
            </h2>
            <ContactForm />
          </section>
        )}
        <dl className={cn("border-b", !formEnabled && "max-w-3xl")}>
          <div className="border-t py-7">
            <dt className="text-muted text-sm">GitHub</dt>
            <dd className="mt-1">
              <a href={site.github.url} className={link}>
                {site.github.org} <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </dd>
          </div>
          <div className="border-t py-7">
            <dt className="text-muted text-sm">Website</dt>
            <dd className="mt-1">
              <a href={site.url} className={link}>
                {site.domain}
              </a>
            </dd>
          </div>
          <div className="border-t py-7">
            <dt className="text-muted text-sm">Location</dt>
            <dd className="mt-1 flex min-h-11 items-center text-xl font-medium tracking-tight">
              {site.location}
            </dd>
          </div>
        </dl>
      </div>
    </>
  );
}
