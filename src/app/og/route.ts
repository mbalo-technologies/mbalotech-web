import { site } from "@/config/site";
import { socialCard } from "@/lib/seo/social-card";

export const dynamic = "force-static";

export function GET() {
  return socialCard({ title: site.tagline, detail: site.name });
}
