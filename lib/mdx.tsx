import 'server-only'

import path from 'node:path'
import { evaluate } from '@mdx-js/mdx'
import type { MDXComponents } from 'mdx/types'
import * as runtime from 'react/jsx-runtime'
// Remark packages
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import remarkCodeTitles from './remark-code-title'
import remarkCodeLang from './remark-code-lang'
import remarkTocHeadings, { type TocHeading } from './remark-toc-headings'
import remarkImgToJsx from './remark-img-to-jsx'
// Rehype packages
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeKatex from 'rehype-katex'
import rehypeCitation from 'rehype-citation'
import rehypePrettyCode, { type Options as PrettyCodeOptions } from 'rehype-pretty-code'
import rehypePresetMinify from 'rehype-preset-minify'

const root = process.cwd()

const prettyCodeOptions: PrettyCodeOptions = {
  theme: { light: 'github-light', dark: 'github-dark-dimmed' },
  // Use the notebook's own code background instead of the theme's
  keepBackground: false,
  defaultLang: 'plaintext',
}

/**
 * Compiles an MDX body (front matter already stripped) into a server component.
 * Runs at build time during static generation, so no MDX runtime ships to the browser.
 */
export async function compileMdx(source: string) {
  const toc: TocHeading[] = []

  const { default: MDXContent } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [
      [remarkTocHeadings, { exportRef: toc }],
      remarkGfm,
      remarkCodeTitles,
      remarkCodeLang,
      remarkMath,
      remarkImgToJsx,
    ],
    rehypePlugins: [
      rehypeSlug,
      rehypeAutolinkHeadings,
      rehypeKatex,
      [rehypeCitation, { path: path.join(root, 'data') }],
      [rehypePrettyCode, prettyCodeOptions],
      rehypePresetMinify,
    ],
  })

  return { MDXContent, toc }
}

export type CompiledMdx = Awaited<ReturnType<typeof compileMdx>>
export type { MDXComponents }
