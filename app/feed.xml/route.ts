import { getAllPosts } from '@/lib/content'
import { generateRss, rssResponse } from '@/lib/rss'

export const dynamic = 'force-static'

export function GET() {
  return rssResponse(generateRss(getAllPosts()))
}
