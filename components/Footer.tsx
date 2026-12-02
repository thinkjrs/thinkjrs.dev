import Link from './Link'
import siteMetadata from '@/data/siteMetadata'

const links = [
  { href: '/feed.xml', label: 'rss' },
  { href: siteMetadata.github, label: 'github' },
  { href: siteMetadata.linkedin, label: 'linkedin' },
  { href: siteMetadata.twitter, label: 'x' },
  { href: `mailto:${siteMetadata.email}`, label: 'email' },
]

export default function Footer() {
  return (
    <footer className="mt-24 flex flex-col gap-4 border-t border-rule py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {siteMetadata.author}
      </p>
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {links.map(({ href, label }) => (
          <li key={label}>
            {/* RSS is same-origin but not a page, so use a plain anchor */}
            {href.startsWith('/') ? (
              <a href={href} className="transition-colors hover:text-accent">
                {label}
              </a>
            ) : (
              <Link href={href} className="transition-colors hover:text-accent">
                {label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </footer>
  )
}
