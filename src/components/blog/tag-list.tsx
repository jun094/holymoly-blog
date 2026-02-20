import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface TagListProps {
  tags: { name: string; count: number }[];
}

export function TagList({ tags }: TagListProps) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map(({ name, count }) => (
        <Link key={name} href={`/blog/tags/${encodeURIComponent(name)}`}>
          <Badge
            variant="secondary"
            className="cursor-pointer hover:bg-secondary/80"
          >
            {name}
            <span className="ml-1 text-muted-foreground">{count}</span>
          </Badge>
        </Link>
      ))}
    </div>
  );
}
