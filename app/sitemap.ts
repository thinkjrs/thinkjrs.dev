import type { MetadataRoute } from 'next'
import siteMetadata from '@/data/siteMetadata'
import { getAllPosts, getAllTags } from '@/lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteMetadata.siteUrl}${path}`

  const pages = ['', '/about', '/blog', '/tags', '/things'].map((path) => ({ url: url(path) }))

  // Posts whose canonical home is another site are left out, as before
  const posts = getAllPosts()
    .filter((post) => !post.canonicalUrl)
    .map((post) => ({
      url: url(`/blog/${post.slug}`),
      lastModified: post.lastmod ?? post.date,
    }))

  const tags = Object.keys(getAllTags()).map((tag) => ({ url: url(`/tags/${tag}`) }))

  return [...pages, ...posts, ...tags]
}
