'use client'

import { useState, type ReactNode } from 'react'
import EntryList from '@/components/EntryList'
import PageTitle from '@/components/PageTitle'
import Pagination from '@/components/Pagination'
import { BlogNewsletterForm } from '@/components/NewsletterForm'
import type { PostFrontMatter } from '@/lib/content'

type Props = {
  posts: PostFrontMatter[]
  title: ReactNode
  eyebrow?: ReactNode
  description?: ReactNode
  initialDisplayPosts?: PostFrontMatter[]
  pagination?: { currentPage: number; totalPages: number }
}

export default function ListLayout({
  posts,
  title,
  eyebrow,
  description,
  initialDisplayPosts = [],
  pagination,
}: Props) {
  const [searchValue, setSearchValue] = useState('')
  const query = searchValue.trim().toLowerCase()
  const filteredBlogPosts = posts.filter((post) =>
    (post.title + post.summary + post.tags.join(' ')).toLowerCase().includes(query)
  )

  // Show the current page until the reader searches; then search every post
  const displayPosts =
    initialDisplayPosts.length > 0 && !query ? initialDisplayPosts : filteredBlogPosts

  return (
    <>
      <PageTitle eyebrow={eyebrow} description={description}>
        {title}
      </PageTitle>
      <div className="relative mb-8 max-w-md">
        <label htmlFor="search" className="sr-only">
          Search entries
        </label>
        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 font-mono text-sm text-muted">
          /
        </span>
        <input
          id="search"
          type="search"
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder={`search ${posts.length} entries`}
          className="w-full rounded-md border border-rule-strong bg-surface py-2 pr-3 pl-7 font-mono text-sm text-ink outline-none focus:border-accent"
        />
      </div>
      <EntryList posts={displayPosts} />
      {pagination && pagination.totalPages > 1 && !query && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
      <div className="mt-12">
        <BlogNewsletterForm />
      </div>
    </>
  )
}
