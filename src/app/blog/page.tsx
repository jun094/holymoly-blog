import type { Metadata } from "next";
import { PostCard } from "@/components/blog/post-card";
import { TagList } from "@/components/blog/tag-list";
import { blogSource } from "@/lib/source";

export const metadata: Metadata = {
  title: "Blog",
  description: "웹 개발, React, TypeScript에 대한 모든 블로그 포스트 목록",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogListPage() {
  const posts = blogSource
    .getPages()
    .filter((post) => post.data.published !== false)
    .sort(
      (a, b) =>
        new Date(b.data.date).getTime() - new Date(a.data.date).getTime(),
    );

  const tagCounts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }
  const tags = Array.from(tagCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
        <p className="text-muted-foreground">총 {posts.length}개의 글</p>
      </div>

      {tags.length > 0 && (
        <div className="mt-6">
          <TagList tags={tags} />
        </div>
      )}

      <div className="mt-12 space-y-12">
        {(() => {
          const groups = new Map<number, typeof posts>();
          for (const post of posts) {
            const year = new Date(post.data.date).getFullYear();
            const group = groups.get(year) ?? [];
            group.push(post);
            groups.set(year, group);
          }
          return Array.from(groups.entries()).map(([year, yearPosts]) => (
            <section key={year}>
              <h2 className="mb-6 text-lg font-semibold text-muted-foreground">
                {year}
              </h2>
              <div className="space-y-8">
                {yearPosts.map((post) => (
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
            </section>
          ));
        })()}
      </div>
    </div>
  );
}
