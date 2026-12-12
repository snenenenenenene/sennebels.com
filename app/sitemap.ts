import type { MetadataRoute } from "next";
import { FEATURED, HIRE } from "./data/portfolio";
import { ARTICLES, articlePath } from "./data/articles";
import { PROJECTS, PROJECTS_PATH, projectPath } from "./data/projects";

const SITE = "https://sennebels.com";

/**
 * Priority and changeFrequency are hints rather than instructions, but the
 * lastModified date is read: without one, a crawler has nothing to tell it a
 * page moved on. Build time is honest here because the whole site is static.
 */
const PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: PROJECTS_PATH, priority: 0.9, changeFrequency: "monthly" },
  { path: HIRE.path, priority: 0.9, changeFrequency: "monthly" },
  { path: "/nl/website-laten-maken-antwerpen", priority: 0.8, changeFrequency: "monthly" },
  { path: "/nl/app-laten-maken", priority: 0.8, changeFrequency: "monthly" },
  { path: "/now", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/fun", priority: 0.5, changeFrequency: "yearly" },
  { path: "/buurtsit", priority: 0.6, changeFrequency: "weekly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...PAGES.map(({ path, priority, changeFrequency }) => ({
      url: `${SITE}${path}`,
      lastModified,
      changeFrequency,
      priority,
    })),
    ...FEATURED.map((project) => ({
      url: `${SITE}/work/${project.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    ...ARTICLES.map((a) => ({
      url: `${SITE}${articlePath(a.slug)}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...PROJECTS.map((project) => ({
      url: `${SITE}${projectPath(project.slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
