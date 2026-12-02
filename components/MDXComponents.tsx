import type { MDXComponents } from 'mdx/types'
import Image from './Image'
import Link from './Link'
import TOCInline from './TOCInline'
import Pre from './Pre'
import { BlogNewsletterForm } from './NewsletterForm'
import LinkedInFollowButton from './LinkedInFollowButton'

/** Components available to every MDX post and author page */
export const mdxComponents: MDXComponents = {
  Image,
  TOCInline,
  a: Link,
  pre: Pre,
  BlogNewsletterForm,
  FollowButton: LinkedInFollowButton,
}
