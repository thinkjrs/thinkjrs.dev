import { mdxComponents } from '@/components/MDXComponents'
import AuthorLayout from '@/layouts/AuthorLayout'
import { getAuthor } from '@/lib/content'
import { compileMdx } from '@/lib/mdx'
import { pageMetadata } from '@/lib/seo'

const author = getAuthor('default')

export const metadata = pageMetadata({
  title: `About - ${author.frontMatter.name}`,
  description: `About me - ${author.frontMatter.name}`,
  path: '/about',
})

export default async function About() {
  const { MDXContent, toc } = await compileMdx(author.content)
  return (
    <AuthorLayout frontMatter={author.frontMatter}>
      <MDXContent components={mdxComponents} toc={toc} />
    </AuthorLayout>
  )
}
