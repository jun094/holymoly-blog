import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

interface PostNavItem {
  title: string;
  slug: string;
}

interface PostNavigationProps {
  prev?: PostNavItem;
  next?: PostNavItem;
}

export function PostNavigation({ prev, next }: PostNavigationProps) {
  if (!prev && !next) return null;

  return (
    <nav className="mt-16 grid grid-cols-2 gap-4 border-t border-border pt-8">
      {prev ? (
        <Link
          href={`/blog/${prev.slug}`}
          className="group flex flex-col gap-1 rounded-lg p-3 transition-colors hover:bg-muted"
        >
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              strokeWidth={2}
              className="size-3"
            />
            이전 글
          </span>
          <span className="text-sm font-medium transition-colors group-hover:text-primary">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={`/blog/${next.slug}`}
          className="group flex flex-col items-end gap-1 rounded-lg p-3 text-right transition-colors hover:bg-muted"
        >
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            다음 글
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              strokeWidth={2}
              className="size-3"
            />
          </span>
          <span className="text-sm font-medium transition-colors group-hover:text-primary">
            {next.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
