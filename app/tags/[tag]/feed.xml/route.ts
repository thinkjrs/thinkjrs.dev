import { getAllTags, getPostsByTag } from '@/lib/content'
import { generateRss, rssResponse } from '@/lib/rss'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(getAllTags()).map((tag) => ({ tag }))
}

export async function GET(_request: Request, { params }: RouteContext<'/tags/[tag]/feed.xml'>) {
  const { tag } = await params
  return rssResponse(generateRss(getPostsByTag(tag), `tags/${tag}/feed.xml`))
}
