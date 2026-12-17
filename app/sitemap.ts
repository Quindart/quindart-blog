import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { blogService } from "@/lib/services/blog.service";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.url}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/project`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/community`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  try {
    const posts = await blogService.getAllPosts();
    const postRoutes: MetadataRoute.Sitemap = posts
      .filter((post) => post.status === "published")
      .map((post) => ({
        url: `${siteConfig.url}/blog/${encodeURIComponent(post.slug)}`,
        lastModified: post.updatedAt,
        changeFrequency: "monthly",
        priority: 0.6,
      }));
    return [...staticRoutes, ...postRoutes];
  } catch {
    // Database unavailable (e.g. at build time) — still serve the static routes.
    return staticRoutes;
  }
}
