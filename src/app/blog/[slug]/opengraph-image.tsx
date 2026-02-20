import { ImageResponse } from "next/og";
import { blogSource } from "@/lib/source";

export const alt = "Blog post cover image";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return blogSource.getPages().map((page) => ({
    slug: page.slugs[0],
  }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = blogSource.getPage([slug]);

  const title = page?.data.title ?? "holymoly zero";
  const description = page?.data.description ?? "";
  const tags = page?.data.tags ?? [];

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "60px 80px",
        backgroundColor: "#0a0a0a",
        color: "#fafafa",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          style={{
            fontSize: "48px",
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            maxWidth: "900px",
          }}
        >
          {title}
        </div>
        {description && (
          <div
            style={{
              fontSize: "24px",
              color: "#a1a1aa",
              maxWidth: "800px",
              lineHeight: 1.4,
            }}
          >
            {description}
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <div style={{ display: "flex", gap: "8px" }}>
          {tags.slice(0, 4).map((tag) => (
            <div
              key={tag}
              style={{
                padding: "6px 16px",
                borderRadius: "9999px",
                backgroundColor: "#27272a",
                color: "#a1a1aa",
                fontSize: "16px",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
        <div
          style={{
            fontSize: "20px",
            fontWeight: 600,
            color: "#7c3aed",
          }}
        >
          holymoly zero
        </div>
      </div>
    </div>,
    { ...size },
  );
}
