import 'server-only'

import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import kebabCase from '@/lib/utils/kebabCase'
import { topicNames } from '@/data/topics'

const root = process.cwd()
const MDX_EXTENSIONS = ['.mdx', '.md']

export const POSTS_PER_PAGE = 5

export type ContentType = 'blog' | 'authors'

export type PostFrontMatter = {
  slug: string
  title: string
  date: string
  lastmod?: string
  tags: string[]
  draft?: boolean
  summary?: string
  images?: string[] | string
  authors?: string[]
  layout?: string
  canonicalUrl?: string
  /** Estimated minutes to read the MDX body */
  readingMinutes: number
  /** 1-based chronological number among published posts (absent for drafts) */
  entry?: number
}

export type AuthorFrontMatter = {
  name: string
  avatar?: string
  occupation?: string
  company?: string
  email?: string
  twitter?: string
  linkedin?: string
  github?: string
  layout?: string
}

function walk(dir: string): string[] {
  return fs.readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry)
    return fs.statSync(full).isDirectory() ? walk(full) : [full]
  })
}

function toIsoDate(value: unknown): string {
  return new Date(value as string).toISOString()
}

/** Slugs (paths relative to data/<type>, without extension) for every MDX/MD file */
export function getSlugs(type: ContentType): string[] {
  const dir = path.join(root, 'data', type)
  return walk(dir)
    .filter((file) => MDX_EXTENSIONS.includes(path.extname(file)))
    .map((file) =>
      file
        .slice(dir.length + 1)
        .replace(/\\/g, '/')
        .replace(/\.(mdx|md)$/, '')
    )
}

/** Raw source for a slug, split into front matter and MDX body */
export function readContent(type: ContentType, slug: string) {
  const base = path.join(root, 'data', type, slug)
  const ext = MDX_EXTENSIONS.find((e) => fs.existsSync(base + e))
  if (!ext) return null
  const { content, data } = matter(fs.readFileSync(base + ext, 'utf8'))
  return { content, data, fileName: `${slug}${ext}` }
}

function toPostFrontMatter(
  slug: string,
  data: Record<string, unknown>,
  content: string
): PostFrontMatter {
  const unknownTags = ((data.tags as string[] | undefined) ?? []).filter(
    (tag) => !topicNames.includes(tag)
  )
  if (unknownTags.length) {
    throw new Error(
      `data/blog/${slug}: unknown tag(s) ${unknownTags.map((t) => `"${t}"`).join(', ')}. ` +
        `Use one of the topics in data/topics.ts: ${topicNames.join(', ')}.`
    )
  }
  return {
    ...(data as Omit<PostFrontMatter, 'slug' | 'date' | 'readingMinutes'>),
    tags: (data.tags as string[] | undefined) ?? [],
    slug,
    date: toIsoDate(data.date),
    ...(data.lastmod ? { lastmod: toIsoDate(data.lastmod) } : {}),
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
  }
}

/** Front matter for a single post, including drafts */
export function getPostFrontMatter(slug: string): PostFrontMatter | null {
  const source = readContent('blog', slug)
  if (!source) return null
  const post = toPostFrontMatter(slug, source.data, source.content)
  if (post.draft === true) return post
  const entry = getAllPosts().find((p) => p.slug === slug)?.entry
  return { ...post, entry }
}

let cachedPosts: PostFrontMatter[] | undefined

/** Published (non-draft) posts, newest first, each numbered in publication order */
export function getAllPosts(): PostFrontMatter[] {
  if (cachedPosts && process.env.NODE_ENV === 'production') return cachedPosts
  const posts = getSlugs('blog')
    .map((slug) => {
      const source = readContent('blog', slug)!
      return toPostFrontMatter(slug, source.data, source.content)
    })
    .filter((post) => post.draft !== true)
    .sort((a, b) => (a.date > b.date ? -1 : a.date < b.date ? 1 : 0))
    .map((post, i, all) => ({ ...post, entry: all.length - i }))
  cachedPosts = posts
  return posts
}

/** Tag slug -> number of published posts with that tag */
export function getAllTags(): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      const key = kebabCase(tag)
      counts[key] = (counts[key] ?? 0) + 1
    }
  }
  return counts
}

export function getPostsByTag(tag: string): PostFrontMatter[] {
  return getAllPosts().filter((post) => post.tags.map((t) => kebabCase(t)).includes(tag))
}

export function getAuthor(slug: string): { frontMatter: AuthorFrontMatter; content: string } {
  const source = readContent('authors', slug)
  if (!source) throw new Error(`Unknown author "${slug}"`)
  return { frontMatter: source.data as AuthorFrontMatter, content: source.content }
}
