import fs from 'node:fs'
import type { Image, Paragraph, Root } from 'mdast'
import { visit } from 'unist-util-visit'
import { imageSize } from 'image-size'

/** Converts markdown images of local files into <Image> elements with known dimensions */
export default function remarkImgToJsx() {
  return (tree: Root) => {
    visit(
      tree,
      // only visit p tags that contain an img element
      (node) =>
        node.type === 'paragraph' && (node as Paragraph).children.some((n) => n.type === 'image'),
      (node) => {
        const paragraph = node as Paragraph
        const imageNode = paragraph.children.find((n) => n.type === 'image') as Image
        const file = `${process.cwd()}/public${imageNode.url}`

        // only local files
        if (!fs.existsSync(file)) return

        const dimensions = imageSize(fs.readFileSync(file))
        const jsxNode = {
          type: 'mdxJsxFlowElement',
          name: 'Image',
          attributes: [
            { type: 'mdxJsxAttribute', name: 'alt', value: imageNode.alt ?? '' },
            { type: 'mdxJsxAttribute', name: 'src', value: imageNode.url },
            { type: 'mdxJsxAttribute', name: 'width', value: String(dimensions.width) },
            { type: 'mdxJsxAttribute', name: 'height', value: String(dimensions.height) },
          ],
          children: [],
        }

        // Change node type from p to div to avoid nesting error
        ;(paragraph as unknown as { type: string }).type = 'div'
        paragraph.children = [jsxNode as unknown as Paragraph['children'][number]]
      }
    )
  }
}
