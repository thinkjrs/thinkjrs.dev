import type { ReactNode } from 'react'

const FOLLOW_URL =
  'https://www.linkedin.com/comm/mynetwork/discovery-see-all?usecase=PEOPLE_FOLLOWS&followMember=thinkjrs'

export default function LinkedInFollowButton({ children }: { children?: ReactNode }) {
  return (
    <a
      href={FOLLOW_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="not-prose inline-block rounded-md border border-ink px-4 py-2 font-mono text-sm font-medium text-ink no-underline transition-colors hover:bg-ink hover:text-paper"
    >
      {children || 'follow on linkedin →'}
    </a>
  )
}
