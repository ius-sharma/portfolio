import type { MetadataRoute } from "next";
import { siteUrl } from "./seo-config";
import { projects } from "@/lib/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map((project) => `/projects/${project.slug}`)].map((route) => ({
    url: new URL(route, siteUrl).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
