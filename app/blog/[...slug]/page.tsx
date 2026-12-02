import { notFound } from 'next/navigation'
import PageTitle from '@/components/PageTitle'
import { mdxComponents } from '@/components/MDXComponents'
import PostLayout from '@/layouts/PostLayout'
import PostSimple from '@/layouts/PostSimple'
import { getAllPosts, getAuthor, getPostFrontMatter, getSlugs, readContent } from '@/lib/content'
import { compileMdx } from '@/lib/mdx'
import { postJsonLd, postMetadata } from '@/lib/seo'

// Post layouts selectable through the `layout` front matter field
const layouts = { PostLayout, PostSimple }
const DEFAULT_LAYOUT = 'PostLayout'

export const dynamicParams = false

export function generateStaticParams() {
  return getSlugs('blog').map((slug) => ({ slug: slug.split('/') }))
}

export async function generateMetadata({ params }: PageProps<'/blog/[...slug]'>) {
  const post = getPostFrontMatter((await params).slug.join('/'))
  if (!post) notFound()
  return postMetadata(post)
}

export default async function BlogPost({ params }: PageProps<'/blog/[...slug]'>) {
  const slug = (await params).slug.join('/')
  const source = readContent('blog', slug)
  const frontMatter = getPostFrontMatter(slug)
  if (!source || !frontMatter) notFound()

  if (frontMatter.draft) {
    return (
      <div className="mt-24 text-center">
        <PageTitle>
          Under Construction{' '}
          <span role="img" aria-label="roadwork sign">
            🚧
          </span>
        </PageTitle>
      </div>
    )
  }

  const allPosts = getAllPosts()
  const postIndex = allPosts.findIndex((post) => post.slug === slug)
  const prev = allPosts[postIndex + 1] ?? null
  const next = allPosts[postIndex - 1] ?? null
  const authorDetails = (frontMatter.authors ?? ['default']).map((a) => getAuthor(a).frontMatter)

  const { MDXContent, toc } = await compileMdx(source.content)
  const layoutName = (frontMatter.layout ?? DEFAULT_LAYOUT) as keyof typeof layouts
  const Layout = layouts[layoutName]
  if (!Layout) throw new Error(`Unknown post layout "${frontMatter.layout}" in ${source.fileName}`)

  const jsonLd = postJsonLd(
    frontMatter,
    authorDetails.map((a) => a.name)
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Layout
        frontMatter={frontMatter}
        fileName={source.fileName}
        authorDetails={authorDetails}
        prev={prev && { slug: prev.slug, title: prev.title }}
        next={next && { slug: next.slug, title: next.title }}
      >
        <MDXContent components={mdxComponents} toc={toc} />
      </Layout>
    </>
  )
}
