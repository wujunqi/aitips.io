import { visit } from 'unist-util-visit'
import type { Parent } from 'unist'

/**
 * Remark plugin to transform mermaid code blocks into Mermaid components
 */
export const remarkMermaidPlugin = () => {
  return (tree: Parent) => {
    visit(tree, 'code', (node: any, index, parent: any) => {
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
          data: {
            _mdxExplicitJsx: true,
          },
        }

        // 替换原来的代码块
        parent.children[index] = mermaidNode as any
      }
    })
  }
} 