import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GiscusComments } from "@/components/blog/giscus-comments";
import { mdxComponents } from "@/components/blog/mdx-components";
import { PostHeader } from "@/components/blog/post-header";
import { PostNavigation } from "@/components/blog/post-navigation";
import { DesktopTOC, MobileTOC } from "@/components/blog/toc";
import { blogSource } from "@/lib/source";
import { getReadingTime } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogSource.getPages().map((page) => ({
    slug: page.slugs[0],
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = blogSource.getPage([slug]);
  if (!page) return {};

  return {
    title: page.data.title,
    description: page.data.description,
    keywords: page.data.tags,
    openGraph: {
      title: page.data.title,
      description: page.data.description,
      type: "article",
      publishedTime: page.data.date,
      tags: page.data.tags,
      authors: ["holymoly zero"],
    },
    twitter: {
      card: "summary_large_image",
      title: page.data.title,
      description: page.data.description,
    },
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const page = blogSource.getPage([slug]);

  if (!page || page.data.published === false) {
    notFound();
  }

  const MDXContent = page.data.body;

  const fullText = page.data.structuredData.contents
    .map((c) => c.content)
    .join(" ");
  const readingTime = getReadingTime(fullText);

  const allPosts = blogSource
    .getPages()
    .filter((p) => p.data.published !== false)
    .sort(
      (a, b) =>
        new Date(b.data.date).getTime() - new Date(a.data.date).getTime(),
    );

  const currentIndex = allPosts.findIndex((p) => p.slugs[0] === slug);

  const prevPost =
    currentIndex < allPosts.length - 1
      ? {
          title: allPosts[currentIndex + 1].data.title,
          slug: allPosts[currentIndex + 1].slugs[0],
        }
      : undefined;

  const nextPost =
    currentIndex > 0
      ? {
          title: allPosts[currentIndex - 1].data.title,
          slug: allPosts[currentIndex - 1].slugs[0],
        }
      : undefined;

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://holymoly.zero";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: page.data.title,
    description: page.data.description,
    datePublished: page.data.date,
    url: `${baseUrl}/blog/${slug}`,
    author: {
      "@type": "Person",
      name: "holymoly zero",
      url: baseUrl,
    },
    keywords: page.data.tags?.join(", "),
    wordCount: fullText.trim().split(/\s+/).length,
    timeRequired: `PT${readingTime}M`,
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="lg:grid lg:grid-cols-[1fr_200px] lg:gap-12">
        <article>
          <PostHeader
            title={page.data.title}
            description={page.data.description}
            date={page.data.date}
            tags={page.data.tags ?? []}
            readingTime={readingTime}
          />
          <MobileTOC toc={page.data.toc} />
          <div className="prose mt-6">
            <MDXContent components={mdxComponents} />
          </div>
          <PostNavigation prev={prevPost} next={nextPost} />
          <GiscusComments />
        </article>
        <DesktopTOC toc={page.data.toc} />
      </div>
    </div>
  );
}
