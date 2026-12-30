import { getProject, getProjects } from "@/lib/projects";
import { socialCard } from "@/lib/seo/social-card";
import { labelFor } from "@/lib/utils/format";
import { projectCategories } from "@/types/project";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/projects/[slug]/og">,
) {
  const entry = await getProject((await params).slug);
  if (!entry) return new Response("Not found", { status: 404 });
  const { name, category } = entry.project;
  return socialCard({ title: name, detail: labelFor(projectCategories, category) });
}
