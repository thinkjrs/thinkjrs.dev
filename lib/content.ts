import 'server-only'

import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import kebabCase from '@/lib/utils/kebabCase'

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

function toPostFrontMatter(slug: string, data: Record<string, unknown>): PostFrontMatter {
  return {
    ...(data as Omit<PostFrontMatter, 'slug' | 'date'>),
    tags: (data.tags as string[] | undefined) ?? [],
    slug,
    date: toIsoDate(data.date),
    ...(data.lastmod ? { lastmod: toIsoDate(data.lastmod) } : {}),
  }
}

/** Front matter for a single post, including drafts */
export function getPostFrontMatter(slug: string): PostFrontMatter | null {
  const source = readContent('blog', slug)
  return source ? toPostFrontMatter(slug, source.data) : null
}

/** Published (non-draft) posts, newest first */
export function getAllPosts(): PostFrontMatter[] {
  return getSlugs('blog')
    .map((slug) => getPostFrontMatter(slug)!)
    .filter((post) => post.draft !== true)
    .sort((a, b) => (a.date > b.date ? -1 : a.date < b.date ? 1 : 0))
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
