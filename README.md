![thinkjrs.dev](/public/static/images/twitter-card.png)

# thinkjrs.dev

The personal site and blog of Jason R. Stevens, CFA, at [thinkjrs.dev](https://thinkjrs.dev).

Built with [Next.js](https://nextjs.org/) (App Router) on [Vercel](https://vercel.com), [Tailwind CSS](https://tailwindcss.com/), TypeScript, and MDX. It started from Timothy Lin's [Tailwind Next.js Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog).

## Development

```bash
yarn install
yarn dev        # http://localhost:3000; MDX edits show on refresh
yarn build      # production build
yarn lint       # ESLint + Prettier, with fixes
yarn typecheck  # generate route types and run tsc
yarn analyze    # Turbopack bundle analyzer
```

Requires Node.js 24 (pinned in `package.json` and `.nvmrc`). Copy `.env.example` to `.env.local` for giscus comments and Buttondown signups.

## Layout

| Path                         | What it holds                                                               |
| ---------------------------- | --------------------------------------------------------------------------- |
| `app/`                       | Routes: pages, RSS feeds, `og.png` card, sitemap, robots, newsletter API    |
| `components/`                | Shared UI; `MDXComponents.tsx` lists the components posts can use           |
| `layouts/`                   | Post, list, and author page layouts                                         |
| `lib/content.ts`             | Reads posts and authors from `data/`                                        |
| `lib/mdx.tsx`                | Compiles MDX at build time with the remark/rehype plugins                   |
| `lib/seo.ts`                 | Page and post metadata, plus Article structured data                        |
| `data/blog/`                 | Posts (`.mdx`/`.md`)                                                        |
| `data/authors/`              | Author profiles; `default.md` is the About page                             |
| `data/siteMetadata.ts`       | Site name, links, GTM ID, giscus settings                                   |
| `data/projectsData.ts`       | Cards on the Things page                                                    |
| `data/headerNavLinks.ts`     | Navigation links                                                            |
| `data/topics.ts`             | The 10 allowed post topics, with descriptions                               |
| `data/legacyTagRedirects.ts` | Old tag slugs and the topics they redirect to                               |
| `css/tailwind.css`           | Design tokens (light/dark), prose, and Shiki code styles                    |
| `next.config.ts`             | Security headers, including the CSP                                         |

## Posts

Front matter fields:

```
title (required)
date (required)
tags (required; one or more topics from data/topics.ts — the build fails on anything else)
lastmod (optional)
draft (optional; drafts render an "Under Construction" page and stay out of lists, feeds, and the sitemap)
summary (optional)
images (optional; defaults to socialBanner in siteMetadata)
authors (optional; file names in data/authors, defaults to ['default'])
layout (optional; PostLayout or PostSimple, defaults to PostLayout)
canonicalUrl (optional; for posts first published elsewhere)
```

Example:

```
---
title: 'A post title'
date: '2026-01-12'
tags: ['Rust', 'Web']
draft: false
summary: 'One or two sentences for lists, feeds, and social cards.'
images: ['/static/images/a-post-title.webp']
authors: ['default']
layout: PostLayout
---
```

Run `node ./scripts/compose.mjs` to scaffold a new post with front matter.

## Deploy

Vercel builds every branch. Pushing to `main` deploys production.

## License

[MIT](LICENSE). Based on the Tailwind Next.js Starter Blog © [Timothy Lin](https://www.timlrx.com).
