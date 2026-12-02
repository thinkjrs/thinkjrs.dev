import ListLayout from '@/layouts/ListLayout'
import siteMetadata from '@/data/siteMetadata'
import { getAllTags, getPostsByTag } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(getAllTags()).map((tag) => ({ tag }))
}

export async function generateMetadata({ params }: PageProps<'/tags/[tag]'>) {
  const { tag } = await params
  return pageMetadata({
    title: `${tag} - ${siteMetadata.author}`,
    description: `${tag} tags - ${siteMetadata.author}`,
    path: `/tags/${tag}`,
    rssPath: `/tags/${tag}/feed.xml`,
  })
}

export default async function TagPage({ params }: PageProps<'/tags/[tag]'>) {
  const { tag } = await params
  const posts = getPostsByTag(tag)
  return (
    <ListLayout
      eyebrow="§ tag"
      title={`#${tag}`}
      description={`${posts.length} ${posts.length === 1 ? 'entry' : 'entries'} · rss at /tags/${tag}/feed.xml`}
      posts={posts}
    />
  )
}
