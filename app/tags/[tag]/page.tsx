import ListLayout from '@/layouts/ListLayout'
import siteMetadata from '@/data/siteMetadata'
import { topics } from '@/data/topics'
import kebabCase from '@/lib/utils/kebabCase'
import { getAllTags, getPostsByTag } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(getAllTags()).map((tag) => ({ tag }))
}

export async function generateMetadata({ params }: PageProps<'/tags/[tag]'>) {
  const { tag } = await params
  const topic = topics.find((t) => kebabCase(t.name) === tag)
  return pageMetadata({
    title: `${topic?.name ?? tag} - ${siteMetadata.author}`,
    description: topic?.description ?? `${tag} - ${siteMetadata.author}`,
    path: `/tags/${tag}`,
    rssPath: `/tags/${tag}/feed.xml`,
  })
}

export default async function TagPage({ params }: PageProps<'/tags/[tag]'>) {
  const { tag } = await params
  const posts = getPostsByTag(tag)
  const topic = topics.find((t) => kebabCase(t.name) === tag)
  return (
    <ListLayout
      eyebrow="§ topic"
      title={`#${tag}`}
      description={
        <>
          {topic?.description}
          <span className="mt-2 block font-mono text-sm text-muted">
            {posts.length} {posts.length === 1 ? 'entry' : 'entries'} ·{' '}
            <a href={`/tags/${tag}/feed.xml`} className="hover:text-accent">
              rss
            </a>
          </span>
        </>
      }
      posts={posts}
    />
  )
}
