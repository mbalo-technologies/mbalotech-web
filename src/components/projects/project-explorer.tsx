"use client";

import { useId } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Label } from "@/components/ui/field";
import {
  CategoryFilter,
  countBy,
  SearchField,
  useUrlFilters,
} from "@/components/ui/filter-bar";
import { filterProjects, listTechnologies } from "@/lib/projects/filter";
import { projectCategories, type Project } from "@/types/project";
import { ProjectGrid } from "./project-grid";

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const { get, set } = useUrlFilters();
  const technologyId = useId();
  const query = get("q");
  const category = get("category");
  const technology = get("technology");
  const results = filterProjects(projects, { query, category, technology });

  return (
    <div>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-6 sm:flex-row">
          <SearchField
            label="Search projects"
            value={query}
            onChange={(q) => set({ q })}
          />
          <div className="sm:w-64">
            <Label htmlFor={technologyId}>Technology</Label>
            <select
              id={technologyId}
              value={technology}
              onChange={(event) => set({ technology: event.target.value })}
              className="border-line-strong bg-background mt-2 h-12 w-full border px-4 text-base"
            >
              <option value="">Any technology</option>
              {listTechnologies(projects).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>
        </div>
        <CategoryFilter
          options={projectCategories}
          counts={countBy(projects.map((p) => p.category))}
          value={category}
          onChange={(slug) => set({ category: slug })}
        />
      </div>
      <p role="status" className="text-muted mt-10 mb-5 font-mono text-[0.8125rem]">
        {results.length} {results.length === 1 ? "project" : "projects"}
      </p>
      {results.length > 0 ? (
        <ProjectGrid projects={results} />
      ) : (
        <EmptyState
          title="No projects match"
          action={
            <Button
              variant="outline"
              onClick={() => set({ q: "", category: "", technology: "" })}
            >
              Clear filters
            </Button>
          }
        >
          <p>Try a different search, or clear the filters to see everything.</p>
        </EmptyState>
      )}
    </div>
  );
}
