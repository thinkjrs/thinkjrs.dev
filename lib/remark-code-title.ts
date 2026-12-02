import type { Root, RootContent } from 'mdast'
import { visit } from 'unist-util-visit'

/** Turns ```lang:title fences into a title bar above the code block */
export default function remarkCodeTitles() {
  return (tree: Root) =>
    visit(tree, 'code', (node, index, parent) => {
      const nodeLang = node.lang || ''
      let language = ''
      let title = ''

      if (nodeLang.includes(':')) {
        language = nodeLang.slice(0, nodeLang.search(':'))
        title = nodeLang.slice(nodeLang.search(':') + 1, nodeLang.length)
      }

      if (!title || !parent || index === undefined) {
        return
      }

      const titleNode = {
        type: 'mdxJsxFlowElement',
        name: 'div',
        attributes: [{ type: 'mdxJsxAttribute', name: 'className', value: 'remark-code-title' }],
        children: [{ type: 'text', value: title }],
        data: { _mdxExplicitJsx: true },
      } as unknown as RootContent

      parent.children.splice(index, 0, titleNode)
      node.lang = language
    })
}
