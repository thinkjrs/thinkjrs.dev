import NextLink from 'next/link'

export default function Pagination({
  totalPages,
  currentPage,
}: {
  totalPages: number
  currentPage: number
}) {
  const prevHref = currentPage - 1 === 1 ? '/blog' : `/blog/page/${currentPage - 1}`
  const nextHref = `/blog/page/${currentPage + 1}`
  const linkClass = 'text-ink hover:text-accent transition-colors'

  return (
    <nav
      className="flex items-center justify-between py-8 font-mono text-sm text-muted"
      aria-label="Pagination"
    >
      {currentPage > 1 ? (
        <NextLink href={prevHref} rel="prev" className={linkClass}>
          ← newer
        </NextLink>
      ) : (
        <span aria-hidden>← newer</span>
      )}
      <span>
        page {currentPage} / {totalPages}
      </span>
      {currentPage < totalPages ? (
        <NextLink href={nextHref} rel="next" className={linkClass}>
          older →
        </NextLink>
      ) : (
        <span aria-hidden>older →</span>
      )}
    </nav>
  )
}
