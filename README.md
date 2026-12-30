# mbalotech-web

The website of [Mbalo Technologies](https://mbalotech.co.za), built with Next.js (App Router), TypeScript, Tailwind CSS and MDX.

## Get started

You need Node.js 22 or later and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Every setting is optional. To change one, copy `.env.example` to `.env.local`; the file explains each variable.

`.npmrc` and `pnpm-workspace.yaml` pin the public npm registry, so installs ignore any private registry in your global npm configuration.

## Commands

| Command                                      | What it does                           |
| -------------------------------------------- | -------------------------------------- |
| `pnpm dev`                                   | Development server. Drafts are visible |
| `pnpm build`, `pnpm start`                   | Production build, then serve it        |
| `pnpm lint`, `pnpm typecheck`, `pnpm format` | Code quality                           |
| `pnpm test`                                  | Unit and component tests               |
| `pnpm build:e2e`, then `pnpm test:e2e`       | End-to-end and accessibility tests     |

The end-to-end tests need a browser once: `pnpm exec playwright install chromium-headless-shell`. They run against two production builds: the real site, and a copy that uses test content (`tests/fixtures`) and a local mail stub. Rebuild after changing code.

## Add a project

**With a case study:** add `src/content/projects/<slug>.mdx`. `budgetflow.mdx` is a complete example, and `src/types/project.ts` lists every field. Add `github` to its front matter when the repository is public.

**From GitHub:** in the repository's settings on GitHub, add a description and one of these topics. It appears within an hour.

`backend-engineering` `systems-programming` `financial-technology` `cloud-infrastructure` `computer-graphics` `developer-tools`

A second topic sets the status: `active` (the default), `experimental` or `maintained`. Archived repositories show as Archived. If a case study links to the same repository, the case study is used.

## Publish an article

1. Copy `src/content/engineering/_template.mdx` to `<slug>.mdx` in the same folder.
2. Write it with `pnpm dev` running.
3. Set `draft: false` and deploy.

Invalid front matter fails the build and names the file and field.

## Turn on the contact form

The form is hidden until mail is configured, so the site never shows a form that does not work.

1. Create a [Resend](https://resend.com) account and verify your sending domain.
2. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.
3. Redeploy. The contact page is static, so the variables are read when the site is built.

Spam protection is a hidden field, a minimum completion time and a limit of five messages an hour per address. The limit is held in memory, so on Vercel it applies to each server instance separately. If spam becomes a problem, move it to a shared store or add a challenge.

## Deploy to Vercel

1. Push this folder to a Git repository and import it in Vercel. No build settings are needed.
2. Add any environment variables you use.
3. Add `mbalotech.co.za` under Domains, then update the DNS records where Vercel tells you to. This replaces whatever the domain serves today.

## Structure

```text
src/
├── app/          Routes, metadata files, error and loading states
├── components/   brand, layout, ui, home, projects, engineering, contact
├── config/       Site copy and links (site.ts), server environment (env.ts)
├── content/      MDX for projects and articles
├── lib/          content, projects, github, contact, seo, utils
└── types/        Zod schemas and the types derived from them
```

## Design notes

- **Logo.** `public/brand/*.svg` and `src/components/brand/paths.ts` are a vector trace of the approved Logo Concept 01. The approved PNGs are in `public/brand/source`.
- **Teal.** `#007F77` is the brand accent. On dark backgrounds it falls short of the WCAG AA contrast ratio for text, so small teal text, links and focus rings use `#2BA69C` there. Fills and the logo keep the brand colour.
- **Motion.** CSS does everything except the navigation indicator. All of it respects `prefers-reduced-motion`.
