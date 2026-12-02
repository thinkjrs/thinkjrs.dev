import ListLayout from '@/layouts/ListLayout'
import siteMetadata from '@/data/siteMetadata'
import { getAllPosts, POSTS_PER_PAGE } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({ title: `Blog - ${siteMetadata.author}`, path: '/blog' })

export default function Blog() {
  const posts = getAllPosts()
  return (
    <ListLayout
      eyebrow="§ entries"
      title="All entries"
      description={siteMetadata.description}
      posts={posts}
      initialDisplayPosts={posts.slice(0, POSTS_PER_PAGE)}
      pagination={{ currentPage: 1, totalPages: Math.ceil(posts.length / POSTS_PER_PAGE) }}
    />
  )
}
