import Link from "next/link";
import { PostCard } from "@/components/blog/post-card";
import { blogSource } from "@/lib/source";

export default function HomePage() {
  const posts = blogSource
    .getPages()
    .filter((post) => post.data.published !== false)
    .sort(
      (a, b) =>
        new Date(b.data.date).getTime() - new Date(a.data.date).getTime(),
    )
    .slice(0, 5);

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://holymoly.zero";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "holymoly zero",
    url: baseUrl,
    description: "웹 개발, React, TypeScript에 대한 기술 블로그",
    inLanguage: "ko",
    author: {
      "@type": "Person",
      name: "holymoly zero",
    },
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">
          holymoly zero<span className="text-primary">.</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          웹 개발, React, TypeScript에 대한 기술 블로그입니다.
        </p>
      </section>

      <section className="mt-16 space-y-8">
        <h2 className="text-xl font-semibold">최근 글</h2>
        <div className="space-y-8">
          {posts.map((post) => (
            <PostCard
              key={post.slugs.join("/")}
              title={post.data.title}
              description={post.data.description}
              date={post.data.date}
              tags={post.data.tags ?? []}
              slug={post.slugs.join("/")}
            />
          ))}
        </div>
        {posts.length > 0 && (
          <Link
            href="/blog"
            className="inline-block text-sm text-primary hover:underline"
          >
            모든 글 보기 &rarr;
          </Link>
        )}
      </section>
    </div>
  );
}
