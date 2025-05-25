import type { Parent } from 'unist'
import { visit } from 'unist-util-visit'

/**
 * 修复MDX解析错误的remark插件
 * 处理以下问题：
 * 1. 数字字符被误认为JSX组件 (<200ms -> &lt;200ms)
 * 2. HTML标签未正确闭合 (<br> -> <br />)  
 * 3. 数学公式语法冲突
 * 4. 其他MDX解析问题
 */
export function remarkMdxFixes() {
  return (tree: Parent, file: any) => {
    // 处理YAML frontmatter中的语法错误
    if (file.value && typeof file.value === 'string') {
      const frontmatterMatch = file.value.match(/^---\n([\s\S]*?)\n---/)
      if (frontmatterMatch) {
        let frontmatter = frontmatterMatch[1]
        
        // 修复常见的YAML语法错误
        frontmatter = frontmatter
          // 修复嵌套映射问题 - 确保多行字符串正确格式化
          .replace(/^(\s*\w+):\s*'([^']*?)…$/gm, "$1: |\n  $2...")
          .replace(/^(\s*\w+):\s*"([^"]*?)…$/gm, "$1: |\n  $2...")
          // 修复包含冒号的标题
          .replace(/^(title|summary):\s*(.+?):(.+?)$/gm, '$1: "$2:$3"')
          // 修复包含特殊字符的字符串
          .replace(/^(\s*\w+):\s*([^'"\n]*['"&<>{}[\]\\].*?)$/gm, '$1: "$2"')
        
        // 重新构建文件内容
        file.value = file.value.replace(frontmatterMatch[0], `---\n${frontmatter}\n---`)
      }
    }
    visit(tree, 'text', (node: any) => {
      if (typeof node.value === 'string') {
        // 修复数字字符被误认为JSX标签的问题
        node.value = node.value
          // 处理 <数字 格式 (如 <200ms, <50%, <1s 等)
          .replace(/(<)(\d+(?:\.\d+)?(?:ms|s|%|px|em|rem|vh|vw|deg|MB|KB|GB|TB|B|bytes?)?\b)/g, '&lt;$2')
          // 处理比较符号和数字 (如 < 200, > 100 等)
          .replace(/(\s)(<)(\s*)(\d+)/g, '$1&lt;$3$4')
          .replace(/(\s)(>)(\s*)(\d+)/g, '$1&gt;$3$4')
          // 处理单独的 < 和 > 符号
          .replace(/(\s)(<)(\s+)(\w)/g, '$1&lt;$3$4')
          .replace(/(\s)(>)(\s+)(\w)/g, '$1&gt;$3$4')
          // 处理行首的 < 和 > 符号
          .replace(/^(<)(\d+)/gm, '&lt;$2')
          .replace(/^(>)(\d+)/gm, '&gt;$2')
      }
    })

    // 处理HTML标签相关问题
    visit(tree, 'html', (node: any) => {
      if (typeof node.value === 'string') {
        // 修复未正确闭合的HTML标签
        node.value = node.value
          // 自闭合标签
          .replace(/<br>/gi, '<br />')
          .replace(/<hr>/gi, '<hr />')
          .replace(/<img([^>]*)>/gi, '<img$1 />')
          .replace(/<input([^>]*)>/gi, '<input$1 />')
          .replace(/<meta([^>]*)>/gi, '<meta$1 />')
          .replace(/<link([^>]*)>/gi, '<link$1 />')
          // 确保标签正确配对
          .replace(/<(\w+)([^>]*)>\s*$/gi, '<$1$2></$1>')
      }
    })



    // 处理段落中的内容
    visit(tree, 'paragraph', (node: any) => {
      visit(node, 'text', (textNode: any) => {
        if (typeof textNode.value === 'string') {
          // 处理段落中常见的问题模式
          textNode.value = textNode.value
            // 处理技术术语中的特殊字符
            .replace(/(\w+)<(\w+)>/g, '$1&lt;$2&gt;')
            // 处理列表项中的数字比较
            .replace(/^(\s*[-*+]\s+.*?)(<)(\d+)/gm, '$1&lt;$3')
            .replace(/^(\s*\d+\.\s+.*?)(<)(\d+)/gm, '$1&lt;$3')
      }
      })
    })

    // 处理数学公式中的特殊字符
    visit(tree, 'math', (node: any) => {
      if (typeof node.value === 'string') {
        // 确保数学公式被正确包装
        if (!node.value.startsWith('$$') && !node.value.endsWith('$$')) {
          if (node.value.includes('\\')) {
            // 包含LaTeX语法，添加数学环境
            node.value = `$$${node.value}$$`
          }
        }
      }
    })

    visit(tree, 'inlineMath', (node: any) => {
      if (typeof node.value === 'string') {
        // 确保行内数学公式被正确包装
        if (!node.value.startsWith('$') && !node.value.endsWith('$')) {
          if (node.value.includes('\\')) {
            node.value = `$${node.value}$`
          }
        }
      }
    })
  }
} 