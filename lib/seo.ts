import type { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'
import type { PostFrontMatter } from '@/lib/content'

// Every page advertises the main feed; tag pages add their own feed too
const rssAlternates = (extra?: { url: string; title: string }) => ({
  'application/rss+xml': [
    { url: '/feed.xml', title: siteMetadata.title },
    ...(extra ? [extra] : []),
  ],
})

const absoluteUrl = (pathOrUrl: string) =>
  /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${siteMetadata.siteUrl}${pathOrUrl}`

type PageMetadataInput = {
  title: string
  description?: string
  path: string
  /** Extra feed for this page, e.g. a tag feed */
  rssPath?: string
}

/** Metadata for regular pages (home, lists, tags, about) */
export function pageMetadata({ title, description, path, rssPath }: PageMetadataInput): Metadata {
  const banner = absoluteUrl(siteMetadata.socialBanner)
  const desc = description ?? siteMetadata.description
  return {
    title,
    description: desc,
    alternates: {
      canonical: path,
      types: rssAlternates(rssPath ? { url: rssPath, title: `${desc} - RSS feed` } : undefined),
    },
    openGraph: {
      title,
      description: desc,
      url: path,
      siteName: siteMetadata.title,
      type: 'website',
      images: [banner],
    },
    twitter: {
      card: 'summary_large_image',
      site: siteMetadata.twitterHandle,
      title,
      description: desc,
      images: [banner],
    },
  }
}

function postImages(post: PostFrontMatter): string[] {
  const images = post.images
  const list = !images || images.length === 0 ? [siteMetadata.socialBanner] : images
  return (typeof list === 'string' ? [list] : list).map(absoluteUrl)
}

/** Metadata for a blog post, including article times and canonical URL */
export function postMetadata(post: PostFrontMatter): Metadata {
  const images = postImages(post)
  const path = `/blog/${post.slug}`
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: post.canonicalUrl ?? path, types: rssAlternates() },
    ...(post.draft ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: post.title,
      description: post.summary,
      url: path,
      siteName: siteMetadata.title,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.lastmod ?? post.date,
      authors: [siteMetadata.author],
      images,
    },
    twitter: {
      card: 'summary_large_image',
      site: siteMetadata.twitterHandle,
      title: post.title,
      description: post.summary,
      images: [images[0]],
    },
  }
}

/** schema.org Article structured data for a post */
export function postJsonLd(post: PostFrontMatter, authorNames: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteMetadata.siteUrl}/blog/${post.slug}`,
    },
    headline: post.title,
    image: postImages(post).map((url) => ({ '@type': 'ImageObject', url })),
    datePublished: post.date,
    dateModified: post.lastmod ?? post.date,
    author: authorNames.map((name) => ({ '@type': 'Person', name })),
    publisher: {
      '@type': 'Organization',
      name: siteMetadata.author,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(siteMetadata.siteLogo),
      },
    },
    description: post.summary,
  }
}
