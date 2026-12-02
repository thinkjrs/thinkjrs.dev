import NextImage from 'next/image'
import NextLink from 'next/link'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import ThemeSwitch from './ThemeSwitch'

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-rule py-5">
      <NextLink href="/" className="group flex items-center gap-3" aria-label="Home">
        <NextImage
          src={siteMetadata.siteLogo}
          alt=""
          width={32}
          height={32}
          priority
          className="h-8 w-8 rounded-full border border-rule object-cover"
        />
        <span className="font-mono text-sm font-medium tracking-tight">
          <span className="text-muted">~/</span>
          <span className="transition-colors group-hover:text-accent">
            {siteMetadata.headerTitle}
          </span>
        </span>
      </NextLink>
      <nav className="flex items-center gap-1 font-mono text-sm" aria-label="Main">
        {headerNavLinks.map((link) => (
          <NextLink
            key={link.title}
            href={link.href}
            className="rounded-sm px-2 py-1 text-graphite lowercase transition-colors hover:text-ink"
          >
            {link.title}
          </NextLink>
        ))}
        <span className="mx-1 h-4 w-px bg-rule" aria-hidden />
        <ThemeSwitch />
      </nav>
    </header>
  )
}
