import { RssIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-8 sm:px-6">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} holymoly zero
        </p>
        <Link
          href="/feed.xml"
          className="text-muted-foreground transition-colors hover:text-foreground"
          aria-label="RSS Feed"
        >
          <HugeiconsIcon icon={RssIcon} strokeWidth={2} className="size-4" />
        </Link>
      </div>
    </footer>
  );
}
