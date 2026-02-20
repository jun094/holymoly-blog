import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface PostHeaderProps {
  title: string;
  description?: string;
  date: string;
  tags: string[];
  readingTime?: number;
}

export function PostHeader({
  title,
  description,
  date,
  tags,
  readingTime,
}: PostHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <time dateTime={date}>
            {new Date(date).toLocaleDateString("ko-KR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          {readingTime && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span>{readingTime}분 읽기</span>
            </>
          )}
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="text-lg text-muted-foreground">{description}</p>
        )}
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Link key={tag} href={`/blog/tags/${encodeURIComponent(tag)}`}>
              <Badge
                variant="secondary"
                className="cursor-pointer hover:bg-secondary/80"
              >
                {tag}
              </Badge>
            </Link>
          ))}
        </div>
      )}
      <Separator />
    </div>
  );
}
