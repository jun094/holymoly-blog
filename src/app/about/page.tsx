import {
  DocumentAttachmentIcon,
  GithubIcon,
  Linkedin01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "웹 개발, React, TypeScript에 관심이 많은 개발자 holymoly zero 소개",
  alternates: {
    canonical: "/about",
  },
};

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/zero",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/zero",
    icon: Linkedin01Icon,
  },
  {
    label: "Resume",
    href: "/resume.pdf",
    icon: DocumentAttachmentIcon,
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <Image
          src="/images/profile.jpg"
          alt="프로필 사진"
          width={160}
          height={160}
          className="shrink-0 rounded-full object-cover"
          priority
        />
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight">About</h1>
          <p className="mt-2 text-muted-foreground">
            웹 개발, React, TypeScript에 관심이 많은 개발자입니다.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.href.startsWith("/") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("/") ? undefined : "noopener noreferrer"
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label={link.label}
              >
                <HugeiconsIcon icon={link.icon} size={16} strokeWidth={2} />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="prose mt-12">
        <p>
          이 블로그에서는 개발하면서 배운 것들, 기술적인 고민과 해결 과정을
          기록합니다.
        </p>
        <h2>Tech Stack</h2>
        <ul>
          <li>React / Next.js</li>
          <li>TypeScript</li>
          <li>Tailwind CSS</li>
        </ul>
        <h2>Contact</h2>
        <p>피드백이나 질문은 언제든 환영합니다.</p>
      </div>
    </div>
  );
}
