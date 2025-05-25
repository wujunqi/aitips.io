import { visit } from 'unist-util-visit'
import type { Root } from 'mdast'

export const remarkMermaidPlugin = () => {
  return (tree: Root) => {
    visit(tree, 'code', (node, index, parent) => {
      if (node.lang === 'mermaid' && parent && index !== undefined) {
        // 将 mermaid 代码块转换为 JSX 组件
        const mermaidNode = {
          type: 'mdxJsxFlowElement',
          name: 'Mermaid',
          attributes: [
            {
              type: 'mdxJsxAttribute',
              name: 'chart',
              value: node.value,
            },
          ],
          children: [],
        }

        // 替换原来的代码块
        parent.children[index] = mermaidNode as any
      }
    })
  }
}
