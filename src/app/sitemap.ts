import type { MetadataRoute } from "next";
import { blogSource } from "@/lib/source";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://holymoly.zero";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = blogSource
    .getPages()
    .filter((post) => post.data.published !== false);

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slugs[0]}`,
    lastModified: new Date(post.data.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const tags = new Set<string>();
  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      tags.add(tag);
    }
  }

  const tagEntries: MetadataRoute.Sitemap = Array.from(tags).map((tag) => ({
    url: `${BASE_URL}/blog/tags/${encodeURIComponent(tag)}`,
    changeFrequency: "weekly",
    priority: 0.3,
  }));

  return [
    {
      url: BASE_URL,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/blog`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...blogEntries,
    ...tagEntries,
  ];
}
