import NextLink from 'next/link'
import kebabCase from '@/lib/utils/kebabCase'

export default function Tag({ text }: { text: string }) {
  return (
    <NextLink
      href={`/tags/${kebabCase(text)}`}
      className="mr-3 text-sm font-medium text-primary-500 uppercase hover:text-primary-600 dark:hover:text-primary-400"
    >
      {text.split(' ').join('-')}
    </NextLink>
  )
}
