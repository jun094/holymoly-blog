import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";
import { Callout } from "@/components/blog/callout";
import {
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTabsList,
  CodeBlockTabsTrigger,
} from "@/components/blog/code-group";
import { CopyButton } from "@/components/blog/copy-button";
import { Separator } from "@/components/ui/separator";

function createHeading(level: 1 | 2 | 3 | 4 | 5 | 6) {
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

  function Heading({ children, id, ...props }: React.ComponentProps<"h1">) {
    if (!id) return <Tag {...props}>{children}</Tag>;

    return (
      <Tag id={id} className="group scroll-mt-20" {...props}>
        <a href={`#${id}`} className="no-underline">
          {children}
          <span className="ml-2 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
            #
          </span>
        </a>
      </Tag>
    );
  }

  Heading.displayName = `Heading${level}`;
  return Heading;
}

export const mdxComponents: MDXComponents = {
  Callout,
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTabsList,
  CodeBlockTabsTrigger,
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  a: ({ href, children, ...props }) => {
    if (href?.startsWith("/")) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  },
  pre: ({ children, ...props }) => (
    <div className="group/code relative">
      <pre {...props}>{children}</pre>
      <CopyButton />
    </div>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="border-l-2 border-primary/50 pl-4 text-muted-foreground italic"
      {...props}
    >
      {children}
    </blockquote>
  ),
  table: ({ children, ...props }) => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...props }) => (
    <th
      className="border border-border px-4 py-2 text-left font-semibold"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td className="border border-border px-4 py-2" {...props}>
      {children}
    </td>
  ),
  hr: () => <Separator className="my-8" />,
  img: ({ src, alt, width, height, ...props }) => {
    if (!src) return null;

    const isStaticImport =
      typeof src === "object" && "src" in src && "width" in src;

    if (isStaticImport) {
      return (
        <Image
          src={src}
          alt={alt ?? ""}
          className="rounded-lg"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          placeholder="blur"
          style={{ width: "100%", height: "auto" }}
          {...props}
        />
      );
    }

    const w =
      typeof width === "string" ? Number.parseInt(width, 10) : (width ?? 800);
    const h =
      typeof height === "string"
        ? Number.parseInt(height, 10)
        : (height ?? 400);

    return (
      <Image
        src={src}
        alt={alt ?? ""}
        width={w}
        height={h}
        className="rounded-lg"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        style={!width ? { width: "100%", height: "auto" } : undefined}
        {...props}
      />
    );
  },
};
