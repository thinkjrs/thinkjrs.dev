import type { TocHeading } from '@/lib/remark-toc-headings'

/** Sticky "on this page" list for the post sidebar (h2 and h3 only) */
export default function TableOfContents({ toc }: { toc: TocHeading[] }) {
  const items = toc.filter((h) => h.depth === 2 || h.depth === 3)
  if (items.length < 2) return null

  return (
    <nav aria-label="On this page">
      <p className="mb-3 label">On this page</p>
      <ol className="space-y-2 border-l border-rule text-sm">
        {items.map((h) => (
          <li key={h.url} className={h.depth === 3 ? 'pl-6' : 'pl-3'}>
            <a
              href={h.url}
              className="-ml-px block border-l border-transparent leading-snug text-graphite transition-colors hover:text-accent"
            >
              {h.value}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
