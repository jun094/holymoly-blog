import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface PostCardProps {
  title: string;
  description?: string;
  date: string;
  tags: string[];
  slug: string;
}

export function PostCard({
  title,
  description,
  date,
  tags,
  slug,
}: PostCardProps) {
  return (
    <article className="flex flex-col gap-1.5">
      <Link href={`/blog/${slug}`} className="group">
        <time dateTime={date} className="text-sm text-muted-foreground">
          {new Date(date).toLocaleDateString("ko-KR", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
        <h3 className="text-lg font-semibold transition-colors group-hover:text-primary">
          {title}
        </h3>
        {description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </Link>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tags.map((tag) => (
            <Link key={tag} href={`/blog/tags/${encodeURIComponent(tag)}`}>
              <Badge
                variant="secondary"
                className="text-xs cursor-pointer hover:bg-secondary/80"
              >
                {tag}
              </Badge>
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}
