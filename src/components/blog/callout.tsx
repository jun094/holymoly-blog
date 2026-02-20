import {
  Alert02Icon,
  AlertDiamondIcon,
  Idea01Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const calloutVariants = cva(
  "my-6 flex gap-3 rounded-lg border p-4 text-sm [&>svg]:mt-0.5 [&>svg]:shrink-0",
  {
    variants: {
      type: {
        info: "border-primary/20 bg-primary/5 text-foreground",
        warn: "border-amber-500/20 bg-amber-500/5 text-foreground",
        error: "border-destructive/20 bg-destructive/5 text-foreground",
        tip: "border-emerald-500/20 bg-emerald-500/5 text-foreground",
      },
    },
    defaultVariants: {
      type: "info",
    },
  },
);

const icons = {
  info: InformationCircleIcon,
  warn: Alert02Icon,
  error: AlertDiamondIcon,
  tip: Idea01Icon,
} as const;

const iconColors = {
  info: "text-primary",
  warn: "text-amber-500",
  error: "text-destructive",
  tip: "text-emerald-500",
} as const;

interface CalloutProps extends VariantProps<typeof calloutVariants> {
  type?: "info" | "warn" | "error" | "tip";
  title?: string;
  children: React.ReactNode;
}

export function Callout({ type = "info", title, children }: CalloutProps) {
  const IconComponent = icons[type];

  return (
    <div data-slot="callout" className={cn(calloutVariants({ type }))}>
      <HugeiconsIcon
        icon={IconComponent}
        strokeWidth={2}
        className={cn("size-5", iconColors[type])}
      />
      <div className="min-w-0 flex-1">
        {title && <p className="mb-1 font-medium">{title}</p>}
        <div className="[&>p]:m-0">{children}</div>
      </div>
    </div>
  );
}
