import type { Root } from 'mdast'
import { visit } from 'unist-util-visit'
import { slug } from 'github-slugger'
import { toString } from 'mdast-util-to-string'

export type TocHeading = {
  value: string
  url: string
  depth: number
}

/** Collects headings into `exportRef` so pages can render a table of contents */
export default function remarkTocHeadings(options: { exportRef: TocHeading[] }) {
  return (tree: Root) =>
    visit(tree, 'heading', (node) => {
      const textContent = toString(node)
      options.exportRef.push({
        value: textContent,
        url: '#' + slug(textContent),
        depth: node.depth,
      })
    })
}
