import { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://mrnf.engineering";
  const currentDate = new Date().toISOString();

  const corePaths = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/experience", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/projects", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/skills", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/homelab", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/certifications", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/contact", changeFrequency: "yearly" as const, priority: 0.8 },
    { path: "/resume", changeFrequency: "monthly" as const, priority: 0.85 },
  ];

  const staticRoutes: MetadataRoute.Sitemap = routing.locales.flatMap((locale) =>
    corePaths.map((route) => ({
      url: `${baseUrl}/${locale}${route.path}`,
      lastModified: currentDate,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          id: `${baseUrl}/id${route.path}`,
          en: `${baseUrl}/en${route.path}`,
        },
      },
    }))
  );

  const projectRoutes: MetadataRoute.Sitemap = routing.locales.flatMap((locale) =>
    caseStudies.map((cs) => ({
      url: `${baseUrl}/${locale}/projects/${cs.slug}`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
      alternates: {
        languages: {
          id: `${baseUrl}/id/projects/${cs.slug}`,
          en: `${baseUrl}/en/projects/${cs.slug}`,
        },
      },
    }))
  );

  return [...staticRoutes, ...projectRoutes];
}
