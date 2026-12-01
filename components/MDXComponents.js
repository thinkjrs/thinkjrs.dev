import { useMemo } from 'react'
import { getMDXComponent } from 'mdx-bundler/client'
import Image from './Image'
import CustomLink from './Link'
import TOCInline from './TOCInline'
import Pre from './Pre'
import { BlogNewsletterForm } from './NewsletterForm'
import LinkedInFollowButton from './LinkedInFollowButton'
import PostLayout from '../layouts/PostLayout'
import PostSimple from '../layouts/PostSimple'
import AuthorLayout from '../layouts/AuthorLayout'

// MDX layouts selectable through the `layout` frontmatter field
const layouts = { PostLayout, PostSimple, AuthorLayout }

export const MDXComponents = {
  Image,
  TOCInline,
  a: CustomLink,
  pre: Pre,
  BlogNewsletterForm: BlogNewsletterForm,
  wrapper: ({ components, layout, ...rest }) => {
    const Layout = layouts[layout]
    if (!Layout) throw new Error(`Unknown MDX layout "${layout}"`)
    return <Layout {...rest} />
  },
  FollowButton: LinkedInFollowButton,
}

export const MDXLayoutRenderer = ({ layout, mdxSource, ...rest }) => {
  const MDXLayout = useMemo(() => getMDXComponent(mdxSource), [mdxSource])

  // getMDXComponent compiles the bundled MDX into a component; useMemo keeps it stable per post
  // eslint-disable-next-line react-hooks/static-components
  return <MDXLayout layout={layout} components={MDXComponents} {...rest} />
}
