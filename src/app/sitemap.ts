import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { getPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/about/", "/skills/", "/projects/", "/experience/", "/blog/", "/contact/"];
  const entries: MetadataRoute.Sitemap = [];

  const add = (path: string, lastModified?: string) =>
    entries.push({
      url: `${site.url}/fr${path}`,
      lastModified: lastModified ? new Date(lastModified) : new Date(),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])) },
    });

  staticPaths.forEach((p) => add(p));
  projects.forEach((p) => add(`/projects/${p.slug}/`));
  getPosts("fr").forEach((p) => add(`/blog/${p.slug}/`, p.date));
  return entries;
}
