import NextLink from 'next/link'
import EntryList from '@/components/EntryList'
import PageTitle from '@/components/PageTitle'
import ProjectList from '@/components/ProjectList'
import { BlogNewsletterForm } from '@/components/NewsletterForm'
import siteMetadata from '@/data/siteMetadata'
import projectsData from '@/data/projectsData'
import { getAllPosts, getAuthor } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

const MAX_DISPLAY = 5

export const metadata = pageMetadata({ title: siteMetadata.title, path: '/' })

function SectionHeading({
  id,
  children,
  href,
  linkText,
}: {
  id: string
  children: string
  href: string
  linkText: string
}) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4">
      <h2 id={id} className="label">
        {children}
      </h2>
      <NextLink
        href={href}
        className="font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        {linkText}
      </NextLink>
    </div>
  )
}

export default function Home() {
  const posts = getAllPosts()
  const { frontMatter: author } = getAuthor('default')

  return (
    <>
      <PageTitle
        eyebrow="§ notebook"
        description={
          <>
            {siteMetadata.description}
            <span className="mt-3 block font-mono text-sm text-muted">
              {author.occupation
                ?.split('|')
                .map((s) => s.trim().toLowerCase())
                .join(' · ')}
              {author.company && <> — {author.company}</>}
            </span>
          </>
        }
      >
        {siteMetadata.author}
      </PageTitle>

      <section aria-labelledby="latest" className="mt-4">
        <SectionHeading id="latest" href="/blog" linkText={`all ${posts.length} entries →`}>
          § latest entries
        </SectionHeading>
        <EntryList posts={posts.slice(0, MAX_DISPLAY)} />
      </section>

      <section aria-labelledby="things" className="mt-16">
        <SectionHeading id="things" href="/things" linkText="with screenshots →">
          § things i make
        </SectionHeading>
        <ProjectList projects={projectsData} withImages={false} />
      </section>

      <div className="mt-16">
        <BlogNewsletterForm />
      </div>
    </>
  )
}
