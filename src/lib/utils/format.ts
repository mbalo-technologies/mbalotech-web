/** Resolve a category slug to its label. */
export function labelFor(
  options: readonly { slug: string; label: string }[],
  slug: string,
): string {
  return options.find((option) => option.slug === slug)?.label ?? slug;
}

/** Format a YYYY-MM-DD date without time-zone drift. */
export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
