type Layer = { name: string; parts: string[]; note?: string };

/**
 * Architecture diagram for MDX: ordered layers joined by connectors. It is plain HTML, so it
 * reflows on small screens and reads as a list to assistive technology.
 */
export function LayerDiagram({ caption, layers }: { caption: string; layers: Layer[] }) {
  return (
    <figure className="not-prose my-10">
      <ol className="list-none p-0">
        {layers.map((layer, index) => (
          <li key={layer.name} className="mt-0">
            {index > 0 && <div aria-hidden className="bg-accent ml-8 h-7 w-0.5" />}
            <div className="bg-surface border p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="text-foreground font-semibold">{layer.name}</p>
                {layer.note && <p className="font-mono text-[0.8125rem]">{layer.note}</p>}
              </div>
              <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                {layer.parts.map((part) => (
                  <li
                    key={part}
                    className="border-line-strong/60 bg-background text-foreground mt-0 border px-3 py-1.5 text-[0.9375rem]"
                  >
                    {part}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-[0.9375rem]">{caption}</figcaption>
    </figure>
  );
}
