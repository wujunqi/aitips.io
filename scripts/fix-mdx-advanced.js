const fs = require('fs')
const path = require('path')

/**
 * 高级MDX修复函数
 */
function fixMdxContentAdvanced(content) {
  return content
    // 1. 修复数学公式中的问题
    .replace(/\\text\{([^}]*?)\}/g, (match, content) => {
      // 保护数学公式中的文本，避免被解析为JSX
      const safeContent = content.replace(/</g, '&lt;').replace(/>/g, '&gt;')
      return `\\text{${safeContent}}`
    })
    
    // 2. 修复LaTeX公式中的下标问题
    .replace(/(\w+)_(\w+)/g, '$1\\_{$2}')
    
    // 3. 修复JSON代码中的引号问题
    .replace(/"action"\s*:\s*"TOOL_NAME"/g, '"action": "TOOL_NAME"')
    .replace(/\{([^}]*?):\s*([^}]*?)\}/g, (match, key, value) => {
      // 如果包含特殊字符，用反引号包围
      if (value.includes('timestamp') || value.includes('userName')) {
        return `{${key}: \`${value}\`}`
      }
      return match
    })
    
    // 4. 修复Mermaid图表中的问题
    .replace(/(\w+)\s*-->\s*(\w+)\{([^}]*?)\?([^}]*?)\}/g, '$1 --> $2{"$3?$4"}')
    
    // 5. 修复HTML标签问题
    .replace(/<\/(\w+)>/g, (match, tagName) => {
      // 检查是否有对应的开始标签
      const openTagRegex = new RegExp(`<${tagName}[^>]*>`, 'g')
      const openTags = content.match(openTagRegex) || []
      const closeTags = content.match(new RegExp(`</${tagName}>`, 'g')) || []
      
      if (openTags.length < closeTags.length) {
        // 如果闭合标签多于开始标签，转义多余的闭合标签
        return `&lt;/${tagName}&gt;`
      }
      return match
    })
    
    // 6. 修复特殊引号问题
    .replace(/"/g, '"')  // 替换右双引号
    .replace(/"/g, '"')  // 替换左双引号
    .replace(/'/g, "'")  // 替换右单引号
    .replace(/'/g, "'")  // 替换左单引号
    
    // 7. 修复强调语法中的HTML标签
    .replace(/\*([^*]*?)<(\w+)>([^*]*?)\*/g, '*$1&lt;$2&gt;$3*')
    .replace(/_([^_]*?)<(\w+)>([^_]*?)_/g, '_$1&lt;$2&gt;$3_')
    
    // 8. 修复剩余的数字比较问题
    .replace(/(<)(\d+(?:\.\d+)?s?\s+for)/g, '&lt;$2')
    .replace(/(\$)(<)(\d+k?\s+spent)/g, '$1&lt;$3')
    
    // 9. 修复数学公式中的特殊字符
    .replace(/\\\|([^|]*?)\\\|_(\d+)/g, '\\|$1\\|_{$2}')
    .replace(/\\sqrt\{([^}]*?)\}/g, (match, content) => {
      const safeContent = content.replace(/</g, '&lt;').replace(/>/g, '&gt;')
      return `\\sqrt{${safeContent}}`
    })
    
    // 10. 修复表格中的特殊字符
    .replace(/(\|[^|]*?)(<)(\$?\d+[^|]*?\|)/g, '$1&lt;$3')
    
    // 11. 修复代码块中的特殊字符
    .replace(/```([^`]*?)```/gs, (match, code) => {
      const safeCode = code.replace(/</g, '&lt;').replace(/>/g, '&gt;')
      return '```' + safeCode + '```'
    })
    

}

/**
 * 修复YAML frontmatter中的问题（已禁用，因为过于激进）
 */
function fixYamlFrontmatter(content) {
  // 禁用YAML frontmatter修复，因为它会破坏正常的格式
  // 如果有YAML错误，应该手动修复或使用专门的YAML修复脚本
  return content
}

function preprocessMdxFiles(contentDir = 'data/blog') {
  const blogDir = path.join(process.cwd(), contentDir)
  
  if (!fs.existsSync(blogDir)) {
    console.log(`Directory ${blogDir} does not exist, skipping preprocessing`)
    return
  }

  const files = fs.readdirSync(blogDir).filter(file => file.endsWith('.mdx'))
  let processedCount = 0

  files.forEach(file => {
    const filePath = path.join(blogDir, file)
    try {
      let content = fs.readFileSync(filePath, 'utf-8')
      
      // 先修复YAML frontmatter
      content = fixYamlFrontmatter(content)
      
      // 再修复MDX内容
      const processedContent = fixMdxContentAdvanced(content)
      
      // 只有内容确实发生了变化才写回文件
      if (processedContent !== content) {
        fs.writeFileSync(filePath, processedContent)
        processedCount++
        console.log(`Advanced fix: ${file}`)
      }
    } catch (error) {
      console.error(`Error processing ${file}:`, error)
    }
  })

  console.log(`🔧 Advanced preprocessed ${processedCount} MDX files`)
}

// 运行高级预处理器
console.log('开始高级修复MDX文件...')
preprocessMdxFiles('data/blog')
preprocessMdxFiles('data/snippets')
preprocessMdxFiles('data/authors')
console.log('高级修复完成！') 