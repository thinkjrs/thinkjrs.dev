import NextLink from 'next/link'
import kebabCase from '@/lib/utils/kebabCase'

export default function Tag({ text, count }: { text: string; count?: number }) {
  return (
    <NextLink
      href={`/tags/${kebabCase(text)}`}
      className="font-mono text-xs text-muted transition-colors hover:text-accent"
    >
      #{kebabCase(text)}
      {count !== undefined && <span className="text-muted/70"> ({count})</span>}
    </NextLink>
  )
}
