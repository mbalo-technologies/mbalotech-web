import { principles } from "@/config/site";

export function Philosophy() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="bg-surface border-t"
    >
      <div className="sheet grid gap-14 py-20 sm:py-28 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="approach-title" className="text-section font-semibold">
            Engineering With Purpose.
          </h2>
          <div className="text-lead text-muted mt-7 max-w-md space-y-5">
            <p>We believe software engineering is more than writing code.</p>
            <p>
              It is about understanding problems, making deliberate design decisions, and
              building solutions that remain reliable and useful.
            </p>
          </div>
        </div>
        <ol className="border-b">
          {principles.map(({ title, body }, index) => (
            <li
              key={title}
              className="reveal grid grid-cols-[3rem_1fr] border-t py-7 sm:grid-cols-[5rem_1fr] sm:py-8"
            >
              <span aria-hidden className="text-accent-text pt-1 font-mono text-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {title}
                </h3>
                <p className="text-muted mt-2">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
