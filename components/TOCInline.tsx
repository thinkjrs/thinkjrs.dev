import type { TocHeading } from '@/lib/remark-toc-headings'

type Props = {
  toc: TocHeading[]
  indentDepth?: number
  fromHeading?: number
  toHeading?: number
  asDisclosure?: boolean
  /** Exclude titles matching this string or any of these strings (case-insensitive) */
  exclude?: string | string[]
}

/** Inline table of contents for use inside MDX: <TOCInline toc={props.toc} /> */
export default function TOCInline({
  toc,
  indentDepth = 3,
  fromHeading = 1,
  toHeading = 6,
  asDisclosure = false,
  exclude = '',
}: Props) {
  const re = new RegExp('^(' + (Array.isArray(exclude) ? exclude.join('|') : exclude) + ')$', 'i')

  const filteredToc = toc.filter(
    (heading) =>
      heading.depth >= fromHeading && heading.depth <= toHeading && !re.test(heading.value)
  )

  const tocList = (
    <ul>
      {filteredToc.map((heading) => (
        <li key={heading.value} className={heading.depth >= indentDepth ? 'ml-6' : undefined}>
          <a href={heading.url}>{heading.value}</a>
        </li>
      ))}
    </ul>
  )

  if (!asDisclosure) return tocList

  return (
    <details open>
      <summary className="ml-6 pt-2 pb-2 text-xl font-bold">Table of Contents</summary>
      <div className="ml-6">{tocList}</div>
    </details>
  )
}
