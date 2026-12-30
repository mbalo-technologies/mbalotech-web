import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ArticleEmptyState } from "@/components/engineering/article-empty-state";
import { isCurrent } from "@/components/layout/nav-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectEmptyState } from "@/components/projects/project-empty-state";
import { project } from "./factories";

describe("ProjectCard", () => {
  it("shows the project and links to its page", () => {
    render(<ProjectCard project={project({ name: "Tracer", slug: "tracer" })} />);
    expect(screen.getByRole("link", { name: "Tracer" })).toHaveAttribute(
      "href",
      "/projects/tracer",
    );
    expect(screen.getByText("Developer Tools")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("shows source and demo links only when they exist", () => {
    const { rerender } = render(<ProjectCard project={project()} />);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    rerender(
      <ProjectCard
        project={project({
          github: "https://github.com/x/y",
          demo: "https://example.com",
        })}
      />,
    );
    expect(
      screen.getByRole("link", { name: /source code for sample/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /live demo of sample/i }),
    ).toBeInTheDocument();
  });
});

it("says plainly when there is nothing to show", () => {
  render(
    <>
      <ProjectEmptyState />
      <ArticleEmptyState />
    </>,
  );
  expect(screen.getByText("No projects published yet")).toBeInTheDocument();
  expect(screen.getByText("The first note is still being written")).toBeInTheDocument();
});

describe("ThemeToggle", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("dark"),
      media: query,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
  });

  it("starts from the system theme, then switches and remembers the choice", async () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <ThemeToggle />
      </ThemeProvider>,
    );
    expect(document.documentElement).toHaveClass("dark");
    await userEvent.click(screen.getByRole("button"));
    expect(document.documentElement).toHaveClass("light");
    expect(localStorage.getItem("theme")).toBe("light");
  });
});

it("marks a section as current on its detail pages, and Home only on Home", () => {
  expect(isCurrent("/projects/budgetflow", "/projects")).toBe(true);
  expect(isCurrent("/projects", "/")).toBe(false);
  expect(isCurrent("/", "/")).toBe(true);
});
