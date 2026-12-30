import { Monogram } from "@/components/brand/logo";
import { PageHeader } from "@/components/layout/page-header";
import { site, values } from "@/config/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Mbalo Technologies is an independent software engineering initiative founded by Odwa Mbalo in Cape Town, South Africa.",
  path: "/about",
});

const statements = [
  {
    title: "Mission",
    body: "To transform ideas into thoughtfully engineered software through continuous learning, experimentation, and technical excellence.",
  },
  {
    title: "Vision",
    body: "To become a recognized technology brand known for engineering excellence, innovation, and dependable software solutions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Mbalo Technologies"
        description="Mbalo Technologies is an independent software engineering initiative founded by Odwa Mbalo."
      >
        <p className="text-lead text-muted mt-5 max-w-2xl">
          We focus on transforming ideas into reliable, thoughtfully engineered software
          through technical exploration and disciplined engineering.
        </p>
      </PageHeader>

      <div className="border-b">
        <div className="sheet grid md:grid-cols-2 md:divide-x">
          {statements.map(({ title, body }) => (
            <section
              key={title}
              className="border-b py-14 last:border-b-0 md:border-b-0 md:py-20 md:first:pr-14 md:last:pl-14"
            >
              <h2 className="text-accent-text font-medium">{title}</h2>
              <p className="mt-5 text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[1.75rem]">
                {body}
              </p>
            </section>
          ))}
        </div>
      </div>

      <section aria-labelledby="values" className="bg-surface border-b">
        <div className="sheet py-20 sm:py-28">
          <h2 id="values" className="text-section font-semibold">
            Core values
          </h2>
          <dl className="mt-12 grid gap-x-16 md:grid-cols-2">
            {values.map(({ title, body }) => (
              <div key={title} className="border-t py-7">
                <dt className="text-xl font-semibold tracking-tight">{title}</dt>
                <dd className="text-muted mt-2">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="founder">
        <div className="sheet grid items-center gap-12 py-20 sm:py-28 md:grid-cols-[18rem_1fr] md:gap-20">
          {/* Placeholder until there is a photograph. */}
          <div
            aria-hidden
            className="bg-surface grid aspect-[4/5] w-full max-w-72 place-items-center border"
          >
            <Monogram className="h-16" />
          </div>
          <div>
            <h2 id="founder" className="text-section font-semibold">
              {site.founder}
            </h2>
            <p className="text-accent-text mt-3">Founder, {site.name}</p>
            <div className="text-lead text-muted mt-7 max-w-xl space-y-5">
              <p>
                Odwa Mbalo founded Mbalo Technologies in {site.location}, as a place to
                design, build and explore software across several areas of computer
                science.
              </p>
              <p>
                The work is guided by technical curiosity, continuous learning, and a
                commitment to software that is reliable, maintainable, and thoughtfully
                designed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
