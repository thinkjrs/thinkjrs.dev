import PageTitle from '@/components/PageTitle'
import ProjectList from '@/components/ProjectList'
import Link from '@/components/Link'
import { BlogNewsletterForm } from '@/components/NewsletterForm'
import siteMetadata from '@/data/siteMetadata'
import projectsData from '@/data/projectsData'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: `Things I Make - ${siteMetadata.author}`,
  path: '/things',
})

export default function Things() {
  return (
    <>
      <PageTitle
        eyebrow="§ things"
        description={
          <>
            Explore my projects, businesses, apps, open-source software, and featured writings.
            <span className="mt-3 block font-mono text-sm text-muted">
              I build for the web in Python and JavaScript on{' '}
              <Link href="https://github.com/thinkjrs" className="text-ink hover:text-accent">
                github/thinkjrs
              </Link>{' '}
              and{' '}
              <Link href="https://gitlab.com/thinkjrs" className="text-ink hover:text-accent">
                gitlab/thinkjrs
              </Link>
              .
            </span>
          </>
        }
      >
        Things I make
      </PageTitle>
      <ProjectList projects={projectsData} />
      <div className="mt-16">
        <BlogNewsletterForm />
      </div>
    </>
  )
}
