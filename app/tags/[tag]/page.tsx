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
  // Capitalize first letter and convert space to dash
  const title = tag[0].toUpperCase() + tag.split(' ').join('-').slice(1)
  return <ListLayout posts={getPostsByTag(tag)} title={title} />
}
