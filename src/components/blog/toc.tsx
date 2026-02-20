"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TOCItem {
  title: React.ReactNode;
  url: string;
  depth: number;
}

interface TOCProps {
  toc: TOCItem[];
}

export function DesktopTOC({ toc }: TOCProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const headingIds = toc.map((item) => item.url.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -80% 0px" },
    );

    for (const id of headingIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [toc]);

  if (toc.length === 0) return null;

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-20">
        <p className="mb-3 text-sm font-medium">On this page</p>
        <nav>
          <ul className="space-y-1 text-sm">
            {toc.map((item) => (
              <li
                key={item.url}
                style={{ paddingLeft: `${(item.depth - 2) * 0.75}rem` }}
              >
                <a
                  href={item.url}
                  className={cn(
                    "block py-1 text-muted-foreground transition-colors hover:text-foreground",
                    activeId === item.url.slice(1) &&
                      "font-medium text-primary",
                  )}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export function MobileTOC({ toc }: TOCProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (toc.length === 0) return null;

  return (
    <div className="mt-6 rounded-lg border border-border p-4 lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-sm font-medium"
      >
        Table of Contents
        <span className={cn("transition-transform", isOpen && "rotate-180")}>
          &#9662;
        </span>
      </button>
      {isOpen && (
        <nav className="mt-3">
          <ul className="space-y-1 text-sm">
            {toc.map((item) => (
              <li
                key={item.url}
                style={{ paddingLeft: `${(item.depth - 2) * 0.75}rem` }}
              >
                <a
                  href={item.url}
                  className="block py-1 text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
