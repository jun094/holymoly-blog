import { Feed } from "feed";
import { blogSource } from "@/lib/source";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://holymoly.dev";

export function GET() {
  const feed = new Feed({
    title: "holymoly zero",
    description: "웹 개발, React, TypeScript에 대한 기술 블로그",
    id: SITE_URL,
    link: SITE_URL,
    language: "ko",
    copyright: `© ${new Date().getFullYear()} holymoly zero`,
    feedLinks: {
      rss2: `${SITE_URL}/feed.xml`,
    },
    author: {
      name: "holymoly zero",
      link: SITE_URL,
    },
  });

  const posts = blogSource
    .getPages()
    .filter((post) => post.data.published !== false)
    .sort(
      (a, b) =>
        new Date(b.data.date).getTime() - new Date(a.data.date).getTime(),
    );

  for (const post of posts) {
    feed.addItem({
      title: post.data.title,
      id: `${SITE_URL}/blog/${post.slugs[0]}`,
      link: `${SITE_URL}/blog/${post.slugs[0]}`,
      description: post.data.description ?? "",
      date: new Date(post.data.date),
      category: (post.data.tags ?? []).map((tag) => ({ name: tag })),
    });
  }

  return new Response(feed.rss2(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
