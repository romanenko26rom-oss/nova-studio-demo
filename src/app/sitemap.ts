import type { MetadataRoute } from "next";
import { posts, projects, services } from "@/lib/queries";
import { siteUrl } from "@/lib/site";
export const dynamic = "force-static";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [work, offers, articles] = await Promise.all([
    projects(),
    services(),
    posts(),
  ]);
  const paths = [
    "/",
    "/about",
    "/work",
    "/services",
    "/insights",
    "/contact",
    "/start-project",
    "/privacy",
    "/terms",
    ...work.map((p) => "/work/" + p.slug),
    ...offers.map((s) => "/services/" + s.slug),
    ...articles.map((p) => "/insights/" + p.slug),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
