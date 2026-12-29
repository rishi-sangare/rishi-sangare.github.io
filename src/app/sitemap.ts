import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

const pages = ["", "research/", "research/llm-judge-label-filter/", "work/", ...projects.map((p) => `work/${p.slug}/`), "cv/", "colophon/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: `https://rishi-sangare.github.io/${p}` }));
}
