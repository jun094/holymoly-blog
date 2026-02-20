"use client";

import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const pre = event.currentTarget
      .closest(".group\\/code")
      ?.querySelector("pre");
    const code = pre?.querySelector("code");
    if (!code) return;

    await navigator.clipboard.writeText(code.textContent || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      variant="ghost"
      size="icon-xs"
      className="absolute right-2 top-2 opacity-0 transition-opacity group-hover/code:opacity-100"
      onClick={handleCopy}
      aria-label="Copy code"
    >
      <HugeiconsIcon
        icon={copied ? Tick02Icon : Copy01Icon}
        strokeWidth={2}
        className="size-3.5"
      />
    </Button>
  );
}
