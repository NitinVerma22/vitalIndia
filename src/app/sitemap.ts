import type { MetadataRoute } from "next";
import { ARTICLES } from "@/data/articles";
import { PROGRAMMES } from "@/data/programmes";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about/",
    "/causes/",
    "/arif/",
    "/blog/",
    "/contact/",
    "/donate/",
    "/privacy-policy/",
    "/terms-and-conditions/",
  ].map((path) => ({
    url: `${baseUrl}${path || "/"}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const categoryRoutes = PROGRAMMES.map((programme) => ({
    url: `${baseUrl}/category/${programme.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const articleRoutes = ARTICLES.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}/`,
    lastModified: new Date(article.archiveDate),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
