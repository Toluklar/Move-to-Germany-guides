import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllGuides } from "@/lib/guides";
import { ROUTES } from "@/data/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/guides",
    "/tools",
    "/tools/route-quiz",
    "/tools/cost-calculator",
    "/tools/document-checklist",
    "/tools/blocked-account-checker",
    "/tools/timeline-estimator",
    "/checklist",
    "/resources",
    "/about",
    "/contact",
    "/disclaimer",
    "/privacy-policy",
    "/imprint",
    "/editorial-policy",
    "/glossary",
  ].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));

  const routePages = ROUTES.map((r) => ({
    url: `${SITE_URL}${r.href}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const guidePages = getAllGuides().map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...routePages, ...guidePages];
}
