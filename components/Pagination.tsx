import Link from '@/components/Link'

export default function Pagination({
  totalPages,
  currentPage,
}: {
  totalPages: number
  currentPage: number
}) {
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <div className="space-y-2 pt-6 pb-8 md:space-y-5">
      <nav className="flex justify-between">
        {prevPage ? (
          <Link
            href={currentPage - 1 === 1 ? `/blog/` : `/blog/page/${currentPage - 1}`}
            rel="prev"
          >
            Previous
          </Link>
        ) : (
          <button className="cursor-auto disabled:opacity-50" disabled>
            Previous
          </button>
        )}
        <span>
          {currentPage} of {totalPages}
        </span>
        {nextPage ? (
          <Link href={`/blog/page/${currentPage + 1}`} rel="next">
            Next
          </Link>
        ) : (
          <button className="cursor-auto disabled:opacity-50" disabled>
            Next
          </button>
        )}
      </nav>
    </div>
  )
}
