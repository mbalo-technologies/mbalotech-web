"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils/cn";
import { Input, Label } from "./field";

const WRITE_DELAY_MS = 250;

const parse = (query: string) => Object.fromEntries(new URLSearchParams(query));
const serialize = (filters: Record<string, string>) =>
  new URLSearchParams(Object.entries(filters).filter(([, value]) => value)).toString();

/**
 * Filters mirrored in the URL, so a filtered view can be shared and survives a reload.
 * Component state is the source of truth and the address follows after a short pause.
 * Writing it on every key press lets Next.js restore an older address over a newer one.
 */
export function useUrlFilters() {
  const address = useSearchParams().toString();
  const [filters, setFilters] = useState(() => parse(address));
  const [seen, setSeen] = useState(address);
  const [written, setWritten] = useState(() => serialize(parse(address)));

  // Adopt navigation from elsewhere, such as the "Projects" link in the header.
  if (address !== seen) {
    setSeen(address);
    if (address !== written) {
      setFilters(parse(address));
      setWritten(serialize(parse(address)));
    }
  }

  const query = serialize(filters);
  useEffect(() => {
    if (query === written) return;
    const timer = setTimeout(() => {
      setWritten(query);
      window.history.replaceState(
        null,
        "",
        query ? `?${query}` : window.location.pathname,
      );
    }, WRITE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [query, written]);

  return {
    get: (key: string) => filters[key] ?? "",
    set: (changes: Record<string, string>) =>
      setFilters((old) => ({ ...old, ...changes })),
  };
}

type SearchFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function SearchField({ label, value, onChange }: SearchFieldProps) {
  const id = useId();
  return (
    <div className="flex-1">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative mt-2">
        <Search
          aria-hidden
          className="text-muted pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2"
        />
        <Input
          id={id}
          type="search"
          value={value}
          autoComplete="off"
          className="pl-11"
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
}

type CategoryFilterProps = {
  options: readonly { slug: string; label: string }[];
  counts: Record<string, number>;
  value: string;
  onChange: (value: string) => void;
};

export function CategoryFilter({
  options,
  counts,
  value,
  onChange,
}: CategoryFilterProps) {
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const all = [{ slug: "", label: "All" }, ...options];
  return (
    <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
      {all.map(({ slug, label }) => {
        const pressed = value === slug;
        return (
          <button
            key={slug}
            type="button"
            aria-pressed={pressed}
            onClick={() => onChange(slug)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 border px-4 text-sm transition-colors",
              pressed
                ? "border-foreground bg-foreground text-background"
                : "border-line-strong text-muted hover:border-foreground hover:text-foreground",
            )}
          >
            {label}
            <span className="font-mono text-xs">
              {slug ? (counts[slug] ?? 0) : total}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function countBy<T extends string>(values: T[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const value of values) counts[value] = (counts[value] ?? 0) + 1;
  return counts;
}
