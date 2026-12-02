import Tag from '@/components/Tag'
import PageTitle from '@/components/PageTitle'
import siteMetadata from '@/data/siteMetadata'
import { getAllPosts, getAllTags } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: `Tags - ${siteMetadata.author}`,
  description: 'Things I blog about',
  path: '/tags',
})

export default function Tags() {
  const tags = getAllTags()
  const groups = new Map<string, string[]>()
  for (const tag of Object.keys(tags).sort()) {
    const letter = /[a-z]/.test(tag[0]) ? tag[0] : '#'
    groups.set(letter, [...(groups.get(letter) ?? []), tag])
  }

  return (
    <>
      <PageTitle
        eyebrow="§ index"
        description={`${Object.keys(tags).length} tags across ${getAllPosts().length} entries.`}
      >
        Tags
      </PageTitle>
      <div className="columns-2 gap-8 border-t border-rule pt-8 sm:columns-3 lg:columns-4">
        {[...groups].map(([letter, list]) => (
          <section key={letter} className="mb-6 break-inside-avoid">
            <h2 className="mb-2 font-mono text-sm font-semibold text-accent uppercase">{letter}</h2>
            <ul className="space-y-1">
              {list.map((t) => (
                <li key={t}>
                  <Tag text={t} count={tags[t]} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
