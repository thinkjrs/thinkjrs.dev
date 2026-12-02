import NextLink from 'next/link'
import PageTitle from '@/components/PageTitle'

export default function NotFound() {
  return (
    <>
      <PageTitle eyebrow="§ 404" description="Sorry, there's no entry at this address.">
        Page not found
      </PageTitle>
      <NextLink
        href="/"
        className="inline-block rounded-md border border-ink px-4 py-2 font-mono text-sm text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        ← back to the notebook
      </NextLink>
    </>
  )
}
