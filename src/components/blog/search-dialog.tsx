"use client";

import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useDocsSearch } from "fumadocs-core/search/client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function SearchDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const { search, setSearch, query } = useDocsSearch({
    type: "fetch",
    api: "/api/search",
  });

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      setIsOpen(open);
      if (!open) setSearch("");
    },
    [setSearch],
  );

  const handleSelect = useCallback(
    (url: string) => {
      handleOpenChange(false);
      router.push(url);
    },
    [router, handleOpenChange],
  );

  const results = query.data === "empty" ? [] : (query.data ?? []);

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger
        className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        aria-label="검색"
      >
        <HugeiconsIcon icon={Search01Icon} strokeWidth={2} className="size-4" />
        <span className="hidden sm:inline">검색</span>
        <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 text-xs text-muted-foreground sm:inline-block">
          ⌘K
        </kbd>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="top-[20%] translate-y-0 sm:max-w-lg gap-0 rounded-2xl p-0 shadow-2xl"
      >
        <DialogTitle className="sr-only">검색</DialogTitle>

        <div className="flex items-center gap-3 border-b border-border px-4">
          <HugeiconsIcon
            icon={Search01Icon}
            strokeWidth={2}
            className="size-4 shrink-0 text-muted-foreground"
          />
          <input
            ref={inputRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="글 검색..."
            className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="text-muted-foreground hover:text-foreground"
            >
              <HugeiconsIcon
                icon={Cancel01Icon}
                strokeWidth={2}
                className="size-4"
              />
            </button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {query.isLoading && (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              검색 중...
            </p>
          )}
          {!query.isLoading && search && results.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              검색 결과가 없습니다.
            </p>
          )}
          {!query.isLoading && !search && (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              키워드를 입력하세요.
            </p>
          )}
          {results.map((result) => (
            <button
              key={result.id}
              type="button"
              className={cn(
                "flex w-full flex-col gap-0.5 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-muted",
                result.type === "page" && "font-medium",
              )}
              onClick={() => handleSelect(result.url)}
            >
              <span className="text-foreground">{result.content}</span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
