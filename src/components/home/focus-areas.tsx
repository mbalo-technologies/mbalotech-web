import { Blocks, Box, ChartCandlestick, Cloud, Cpu, Server } from "lucide-react";

const areas = [
  {
    icon: Server,
    title: "Backend Engineering",
    body: "APIs, distributed systems, and scalable software architectures.",
  },
  {
    icon: Cpu,
    title: "Systems Programming",
    body: "Low-level development, networking, memory management, and performance engineering.",
  },
  {
    icon: ChartCandlestick,
    title: "Financial Technology",
    body: "Financial applications, trading systems, and market infrastructure.",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    body: "Cloud-native applications, automation, and infrastructure engineering.",
  },
  {
    icon: Box,
    title: "Computer Graphics",
    body: "Ray tracing, rendering algorithms, and graphics programming.",
  },
  {
    icon: Blocks,
    title: "Developer Tools",
    body: "Reusable libraries, utilities, and engineering tooling.",
  },
];

export function FocusAreas() {
  return (
    <section aria-labelledby="focus" className="border-t">
      <div className="sheet py-20 sm:py-28">
        <div className="reveal grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 id="focus" className="text-section font-semibold">
            What We Build
          </h2>
          <p className="text-lead text-muted max-w-xl">
            Exploring the intersection of software engineering, computer science, and
            modern technology.
          </p>
        </div>
        {/* One-pixel gaps over a line-coloured base draw the shared rules. */}
        <ul className="bg-line mt-14 grid gap-px border sm:grid-cols-2 lg:grid-cols-3">
          {areas.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="wedge group bg-background hover:bg-surface p-7 transition-colors sm:p-9"
            >
              <Icon
                aria-hidden
                strokeWidth={1.5}
                className="text-muted group-hover:text-accent-text size-7 transition-colors"
              />
              <h3 className="mt-12 text-[1.375rem] font-semibold tracking-tight">
                {title}
              </h3>
              <p className="text-muted mt-3 leading-relaxed">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
