"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/** Follows the system until used, then remembers the choice. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="text-muted hover:text-foreground grid size-11 place-items-center transition-colors"
    >
      {/* CSS picks the icon, so the server and browser always render the same markup. */}
      <Moon aria-hidden className="size-5 dark:hidden" />
      <Sun aria-hidden className="hidden size-5 dark:block" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
