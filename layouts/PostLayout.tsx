import type { ReactNode } from 'react'
import NextLink from 'next/link'
import Link from '@/components/Link'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import Comments from '@/components/Comments'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import TableOfContents from '@/components/TableOfContents'
import siteMetadata from '@/data/siteMetadata'
import type { AuthorFrontMatter, PostFrontMatter } from '@/lib/content'
import type { TocHeading } from '@/lib/remark-toc-headings'
import { entryNumber, isoDate } from '@/lib/utils/formatDate'

type Neighbor = Pick<PostFrontMatter, 'slug' | 'title' | 'entry'>

export type PostLayoutProps = {
  frontMatter: PostFrontMatter
  fileName: string
  authorDetails: AuthorFrontMatter[]
  toc: TocHeading[]
  /** Older post */
  prev?: Neighbor | null
  /** Newer post */
  next?: Neighbor | null
  /** "simple" drops the sidebar and centers a narrower column */
  variant?: 'default' | 'simple'
  children: ReactNode
}

const editUrl = (fileName: string) =>
  `${siteMetadata.siteRepo}/blob/${siteMetadata.siteRepoBranch}/data/blog/${fileName}`
const discussUrl = (slug: string) =>
  `https://x.com/search?q=${encodeURIComponent(`${siteMetadata.siteUrl}/blog/${slug}`)}`
const handle = (url: string) => url.replace(/^https:\/\/(twitter|x)\.com\//, '@')

function NeighborLink({ post, direction }: { post: Neighbor; direction: 'older' | 'newer' }) {
  return (
    <NextLink
      href={`/blog/${post.slug}`}
      className={`group block rounded-md border border-rule bg-surface p-4 transition-colors hover:border-rule-strong ${
        direction === 'newer' ? 'sm:text-right' : ''
      }`}
    >
      <span className="font-mono text-xs text-muted">
        {direction === 'older' ? '← older' : 'newer →'} · No.{entryNumber(post.entry)}
      </span>
      <span className="mt-1 block font-medium tracking-tight text-ink transition-colors group-hover:text-accent">
        {post.title}
      </span>
    </NextLink>
  )
}

export default function PostLayout({
  frontMatter,
  fileName,
  authorDetails,
  toc,
  prev,
  next,
  variant = 'default',
  children,
}: PostLayoutProps) {
  const { slug, date, lastmod, title, summary, tags, entry, readingMinutes } = frontMatter
  const simple = variant === 'simple'

  return (
    <article>
      <ScrollTopAndComment />
      <header
        className={`border-b border-rule pt-12 pb-10 sm:pt-16 ${simple ? 'text-center' : ''}`}
      >
        <p
          className={`flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted ${
            simple ? 'justify-center' : ''
          }`}
        >
          <span className="text-accent">No.{entryNumber(entry)}</span>
          <time dateTime={date}>{isoDate(date)}</time>
          {lastmod && lastmod !== date && <span>updated {isoDate(lastmod)}</span>}
          <span>{readingMinutes} min read</span>
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {summary && (
          <p
            className={`mt-4 text-lg text-pretty text-graphite ${simple ? 'mx-auto' : ''} max-w-2xl`}
          >
            {summary}
          </p>
        )}
        <div
          className={`mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 ${simple ? 'justify-center' : ''}`}
        >
          {authorDetails.map((author) => (
            <div key={author.name} className="flex items-center gap-2.5">
              {author.avatar && (
                <Image
                  src={author.avatar}
                  width={28}
                  height={28}
                  alt=""
                  className="h-7 w-7 rounded-full border border-rule object-cover"
                />
              )}
              <span className="text-sm">
                <span className="font-medium text-ink">{author.name}</span>
                {author.twitter && (
                  <Link
                    href={author.twitter}
                    className="ml-2 font-mono text-xs text-muted hover:text-accent"
                  >
                    {handle(author.twitter)}
                  </Link>
                )}
              </span>
            </div>
          ))}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {tags.map((tag) => (
                <Tag key={tag} text={tag} />
              ))}
            </div>
          )}
        </div>
      </header>

      <div
        className={simple ? 'mx-auto max-w-3xl' : 'grid gap-12 lg:grid-cols-[minmax(0,1fr)_13rem]'}
      >
        <div className="min-w-0">
          <div
            className={`prose-notebook prose max-w-none pt-10 ${
              simple ? '' : 'lg:border-l lg:border-margin-line lg:pl-8'
            }`}
          >
            {children}
          </div>

          <p className="mt-12 flex flex-wrap gap-x-4 gap-y-2 border-t border-rule pt-6 font-mono text-xs text-muted">
            <Link href={discussUrl(slug)} rel="nofollow" className="hover:text-accent">
              discuss on x ↗
            </Link>
            <Link href={editUrl(fileName)} className="hover:text-accent">
              view source on github ↗
            </Link>
          </p>

          {(prev || next) && (
            <nav className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="More entries">
              <div>{prev && <NeighborLink post={prev} direction="older" />}</div>
              <div>{next && <NeighborLink post={next} direction="newer" />}</div>
            </nav>
          )}

          <Comments />
        </div>

        {!simple && (
          <aside className="hidden lg:block">
            <div className="sticky top-8 space-y-8 pt-10">
              <TableOfContents toc={toc} />
              <NextLink
                href="/blog"
                className="block font-mono text-xs text-muted transition-colors hover:text-accent"
              >
                ← all entries
              </NextLink>
            </div>
          </aside>
        )}
      </div>
    </article>
  )
}
