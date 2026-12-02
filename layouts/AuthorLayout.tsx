import type { ReactNode } from 'react'
import Image from '@/components/Image'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import { BlogNewsletterForm } from '@/components/NewsletterForm'
import type { AuthorFrontMatter } from '@/lib/content'

export default function AuthorLayout({
  children,
  frontMatter,
}: {
  children: ReactNode
  frontMatter: AuthorFrontMatter
}) {
  const { name, avatar, occupation, company, email, twitter, linkedin, github } = frontMatter

  const facts: { key: string; value: ReactNode }[] = [
    company && { key: 'at', value: company },
    email && { key: 'email', value: <Link href={`mailto:${email}`}>{email}</Link> },
    github && { key: 'github', value: <Link href={github}>{github.replace('https://', '')}</Link> },
    linkedin && {
      key: 'linkedin',
      value: <Link href={linkedin}>{linkedin.replace('https://www.', '')}</Link>,
    },
    twitter && {
      key: 'x',
      value: <Link href={twitter}>{twitter.replace(/^https:\/\/(twitter|x)\.com\//, '@')}</Link>,
    },
  ].filter(Boolean) as { key: string; value: ReactNode }[]

  return (
    <>
      <PageTitle eyebrow="§ about" description={occupation}>
        {name}
      </PageTitle>
      <div className="grid gap-12 border-t border-rule pt-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside>
          {avatar && (
            <Image
              src={avatar}
              alt={name}
              width={208}
              height={208}
              className="w-40 rounded-md border border-rule object-cover lg:w-full"
            />
          )}
          <dl className="mt-6 space-y-3 font-mono text-xs">
            {facts.map(({ key, value }) => (
              <div key={key}>
                <dt className="text-muted">{key}</dt>
                <dd className="mt-0.5 break-words text-ink [&_a]:hover:text-accent">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <div className="prose-notebook prose max-w-none lg:border-l lg:border-margin-line lg:pl-8">
          {children}
          <BlogNewsletterForm />
        </div>
      </div>
    </>
  )
}
