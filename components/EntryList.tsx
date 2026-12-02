import NextLink from 'next/link'
import Tag from './Tag'
import type { PostFrontMatter } from '@/lib/content'
import { entryNumber, isoDate } from '@/lib/utils/formatDate'

/** Notebook-style list of posts: date and entry number in the margin, title and tags beside */
export default function EntryList({
  posts,
  showSummary = true,
}: {
  posts: PostFrontMatter[]
  showSummary?: boolean
}) {
  if (!posts.length) {
    return <p className="py-8 font-mono text-sm text-muted">No entries found.</p>
  }

  return (
    <ol className="divide-y divide-rule border-y border-rule">
      {posts.map(({ slug, date, title, summary, tags, entry, readingMinutes }) => (
        <li key={slug}>
          <article className="group grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
            <div className="flex gap-3 font-mono text-xs text-muted sm:flex-col sm:gap-1 sm:pt-1">
              <time dateTime={date}>{isoDate(date)}</time>
              <span>
                <span className="text-accent">No.{entryNumber(entry)}</span>
                <span className="sm:hidden"> · {readingMinutes} min</span>
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-pretty text-ink">
                <NextLink
                  href={`/blog/${slug}`}
                  className="transition-colors group-hover:text-accent"
                >
                  {title}
                </NextLink>
              </h2>
              {showSummary && summary && (
                <p className="mt-2 line-clamp-2 text-pretty text-graphite">{summary}</p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="hidden font-mono text-xs text-muted sm:inline">
                  {readingMinutes} min read
                </span>
                {tags.map((tag) => (
                  <Tag key={tag} text={tag} />
                ))}
              </div>
            </div>
          </article>
        </li>
      ))}
    </ol>
  )
}
