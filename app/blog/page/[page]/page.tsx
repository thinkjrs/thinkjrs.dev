import { notFound } from 'next/navigation'
import ListLayout from '@/layouts/ListLayout'
import siteMetadata from '@/data/siteMetadata'
import { getAllPosts, POSTS_PER_PAGE } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false

const totalPages = () => Math.ceil(getAllPosts().length / POSTS_PER_PAGE)

export function generateStaticParams() {
  return Array.from({ length: totalPages() }, (_, i) => ({ page: (i + 1).toString() }))
}

export async function generateMetadata({ params }: PageProps<'/blog/page/[page]'>) {
  const { page } = await params
  return pageMetadata({ title: `Blog - ${siteMetadata.author}`, path: `/blog/page/${page}` })
}

export default async function BlogPage({ params }: PageProps<'/blog/page/[page]'>) {
  const pageNumber = parseInt((await params).page, 10)
  const posts = getAllPosts()
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > totalPages()) notFound()

  return (
    <ListLayout
      posts={posts}
      initialDisplayPosts={posts.slice(
        POSTS_PER_PAGE * (pageNumber - 1),
        POSTS_PER_PAGE * pageNumber
      )}
      pagination={{ currentPage: pageNumber, totalPages: totalPages() }}
      eyebrow={`§ entries · page ${pageNumber}`}
      title="All entries"
    />
  )
}
