import NextLink from 'next/link'
import PageTitle from '@/components/PageTitle'
import siteMetadata from '@/data/siteMetadata'
import { topics } from '@/data/topics'
import { getAllPosts, getPostsByTag } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { entryNumber } from '@/lib/utils/formatDate'
import kebabCase from '@/lib/utils/kebabCase'

export const metadata = pageMetadata({
  title: `Topics - ${siteMetadata.author}`,
  description: 'Things I write about',
  path: '/tags',
})

export default function Topics() {
  const sections = topics
    .map((topic) => ({
      ...topic,
      slug: kebabCase(topic.name),
      posts: getPostsByTag(kebabCase(topic.name)),
    }))
    .filter((topic) => topic.posts.length > 0)

  return (
    <>
      <PageTitle
        eyebrow="§ topics"
        description={`${getAllPosts().length} entries filed under ${sections.length} topics.`}
      >
        Topics
      </PageTitle>
      <div className="grid gap-x-10 border-t border-rule sm:grid-cols-2">
        {sections.map((topic) => (
          <section key={topic.slug} className="border-b border-rule py-8">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-tight text-ink">
                <NextLink
                  href={`/tags/${topic.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  <span className="font-mono text-accent">#</span>
                  {topic.slug}
                </NextLink>
              </h2>
              <span className="font-mono text-xs text-muted">
                {topic.posts.length} {topic.posts.length === 1 ? 'entry' : 'entries'}
              </span>
            </div>
            <p className="mt-1 text-sm text-graphite">{topic.description}</p>
            <ol className="mt-4 space-y-1.5">
              {topic.posts.map((post) => (
                <li key={post.slug} className="flex gap-3 text-sm">
                  <span className="shrink-0 pt-px font-mono text-xs text-muted">
                    No.{entryNumber(post.entry)}
                  </span>
                  <NextLink
                    href={`/blog/${post.slug}`}
                    className="text-ink transition-colors hover:text-accent"
                  >
                    {post.title}
                  </NextLink>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  )
}
