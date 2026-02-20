import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Figtree, Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://holymoly.zero",
  ),
  title: {
    default: "holymoly zero",
    template: "%s | holymoly zero",
  },
  description: "웹 개발, React, TypeScript에 대한 기술 블로그",
  keywords: [
    "웹 개발",
    "React",
    "TypeScript",
    "Next.js",
    "프론트엔드",
    "기술 블로그",
  ],
  authors: [{ name: "holymoly zero" }],
  creator: "holymoly zero",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "holymoly zero",
  },
  twitter: {
    card: "summary_large_image",
    title: "holymoly zero",
    description: "웹 개발, React, TypeScript에 대한 기술 블로그",
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={figtree.variable} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
