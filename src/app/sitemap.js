import { projects } from "@/data/projects";
import { journalArticles } from "@/data/journal";

export default function sitemap() {
  const baseUrl = "https://kimayainteriors.com";

  // Core Pages
  const staticRoutes = [
    "",
    "/projects",
    "/studio",
    "/journal",
    "/testimonials",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic Project Pages
  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // Dynamic Journal Pages
  const journalRoutes = journalArticles.map((a) => ({
    url: `${baseUrl}/journal/${a.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...journalRoutes];
}

