import type { Root } from 'mdast'
import { visit } from 'unist-util-visit'
import { bundledLanguages, bundledLanguagesAlias } from 'shiki'

/**
 * Normalizes fence languages for Shiki: lowercases them (```JavaScript) and drops ones
 * Shiki doesn't know (```cron) so those blocks render as plain text instead of failing.
 */
export default function remarkCodeLang() {
  return (tree: Root) =>
    visit(tree, 'code', (node) => {
      if (!node.lang) return
      const lang = node.lang.trim().toLowerCase()
      node.lang = lang in bundledLanguages || lang in bundledLanguagesAlias ? lang : null
    })
}
