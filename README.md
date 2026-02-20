# holymoly zero

Next.js + fumadocs 기반 기술 블로그

## Tech Stack

- **Framework**: Next.js 16 (App Router, SSG)
- **Content**: fumadocs-mdx (headless)
- **Styling**: Tailwind CSS v4, shadcn/ui (base-maia)
- **Code**: Shiki + Twoslash
- **Comments**: giscus (GitHub Discussions)
- **Analytics**: Vercel Analytics
- **Lint/Format**: Biome

## Getting Started

```bash
pnpm install
pnpm dev
```

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | 개발 서버 실행 |
| `pnpm build` | 프로덕션 빌드 |
| `pnpm lint` | Biome 린트 |
| `pnpm format` | Biome 포맷 |

## Project Structure

```
content/blog/       # MDX 블로그 포스트
src/app/            # Next.js App Router 페이지
src/components/     # React 컴포넌트
src/styles/         # CSS 모듈 (theme, prose, code-block, twoslash)
public/images/      # 정적 이미지
```

## Environment Variables

```bash
# giscus (GitHub Discussions 댓글)
NEXT_PUBLIC_GISCUS_REPO=
NEXT_PUBLIC_GISCUS_REPO_ID=
NEXT_PUBLIC_GISCUS_CATEGORY=
NEXT_PUBLIC_GISCUS_CATEGORY_ID=

# Site URL (OG Image 등)
NEXT_PUBLIC_SITE_URL=
```
