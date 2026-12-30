import type { ReactNode } from "react";

type PageHeaderProps = { title: string; description?: string; children?: ReactNode };

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <header className="border-b">
      <div className="sheet py-16 sm:py-24">
        <h1 className="text-page max-w-4xl font-semibold">{title}</h1>
        {description && (
          <p className="text-lead text-muted mt-6 max-w-2xl">{description}</p>
        )}
        {children}
      </div>
    </header>
  );
}
