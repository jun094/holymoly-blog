import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/post-card";
import { blogSource } from "@/lib/source";

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = new Set<string>();
  for (const page of blogSource.getPages()) {
    for (const tag of page.data.tags ?? []) {
      tags.add(tag);
    }
  }
  return Array.from(tags).map((tag) => ({ tag }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  return {
    title: `#${decoded}`,
    description: `"${decoded}" 태그가 있는 글 목록`,
    alternates: {
      canonical: `/blog/tags/${tag}`,
    },
  };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);

  const posts = blogSource
    .getPages()
    .filter(
      (post) =>
        post.data.published !== false &&
        (post.data.tags ?? []).includes(decodedTag),
    )
    .sort(
      (a, b) =>
        new Date(b.data.date).getTime() - new Date(a.data.date).getTime(),
    );

  if (posts.length === 0) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">#{decodedTag}</h1>
        <p className="text-muted-foreground">{posts.length}개의 글</p>
      </div>

      <div className="mt-12 space-y-8">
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
    </div>
  );
}
