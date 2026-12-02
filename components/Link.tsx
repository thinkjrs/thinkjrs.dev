import NextLink from 'next/link'
import type { AnchorHTMLAttributes } from 'react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }

/** Internal links use next/link; anchors stay in-page; everything else opens in a new tab */
export default function Link({ href, ...rest }: Props) {
  if (href?.startsWith('/')) {
    return <NextLink href={href} {...rest} />
  }

  if (href?.startsWith('#')) {
    return <a href={href} {...rest} />
  }

  return <a target="_blank" rel="noopener noreferrer" href={href} {...rest} />
}
