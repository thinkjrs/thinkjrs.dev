import PostLayout, { type PostLayoutProps } from './PostLayout'

/** Post without the sidebar, centered in a narrower column */
export default function PostSimple(props: PostLayoutProps) {
  return <PostLayout {...props} variant="simple" />
}
