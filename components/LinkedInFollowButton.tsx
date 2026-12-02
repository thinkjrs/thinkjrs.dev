import type { ReactNode } from 'react'

const FOLLOW_URL =
  'https://www.linkedin.com/comm/mynetwork/discovery-see-all?usecase=PEOPLE_FOLLOWS&followMember=thinkjrs'

export default function LinkedInFollowButton({ children }: { children?: ReactNode }) {
  return (
    <a
      href={FOLLOW_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mr-2 mb-2 inline-block rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white no-underline hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 focus:outline-hidden dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
    >
      {children || `Follow me on LinkedIn`}
    </a>
  )
}
