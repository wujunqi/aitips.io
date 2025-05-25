const fs = require('fs')
const path = require('path')

/**
 * 修复MDX文件中的语法问题
 */
function fixMdxContent(content) {
  return content
    // 1. 修复最常见的数字比较问题
    .replace(/(\(typically\s*)<(\d+ms)/gi, '$1&lt;$2')
    .replace(/(\btimes?\s*\(typically\s*)<(\d+ms)/gi, '$1&lt;$2')
    .replace(/(\bAPI\s+response\s+times?\s*\(typically\s*)<(\d+ms)/gi, '$1&lt;$2')
    .replace(/(\bresponse\s+times?\s*\(typically\s*)<(\d+ms)/gi, '$1&lt;$2')
    .replace(/(\bdirectly\s+impact\s+API\s+response\s+times?\s*\(typically\s*)<(\d+ms)/gi, '$1&lt;$2')
    
    // 2. 修复列表项中的数字比较
    .replace(/^(\s*[-*+]\s+)(<)(\d+ms)/gm, '$1&lt;$3')
    .replace(/^(\s*[-*+]\s+.*?)(<)(\d+)/gm, '$1&lt;$3')
    .replace(/^(\s*\d+\.\s+.*?)(<)(\d+)/gm, '$1&lt;$3')
    
    // 3. 修复技术术语中的尖括号
    .replace(/\b(\w+)<([A-Z]\w*)>/g, '$1&lt;$2&gt;')
    .replace(/(\w+)<(T)>/g, '$1&lt;$2&gt;')
    .replace(/\bIntegral<T>/g, 'Integral&lt;T&gt;')
    .replace(/\bFloatingPoint<T>/g, 'FloatingPoint&lt;T&gt;')
    
    // 4. 修复特定的技术指标
    .replace(/(\bkeep\s+work\s*)<(\d+ms)/gi, '$1&lt;$2')
    .replace(/(\btarget\s+LCP\s*)<(\d+s)/gi, '$1&lt;$2')
    .replace(/(\bresource\s+usage[^<]*?)<(\d+%)/gi, '$1&lt;$2')
    .replace(/(\bparameter\s+LLMs[^<]*?)<(\d+B)/gi, '$1&lt;$2')
    .replace(/(\blatency[^<]*?)<(\d+s)/gi, '$1&lt;$2')
    .replace(/(\bP99\s+latency[^<]*?)<(\d+ms)/gi, '$1&lt;$2')
    .replace(/(\bSmall\s+Tables\s*\()<(\d+)/gi, '$1&lt;$2')
    .replace(/(\bteams\s*)<(\d+)/gi, '$1&lt;$2')
    .replace(/(\bsprinting\s*)<(\d+\s+minutes)/gi, '$1&lt;$2')
    .replace(/(\bthresholds\s*\([^)]*?from\s*)<(\d+)/gi, '$1&lt;$2')
    
    // 5. 修复引号中的特殊标签
    .replace(/(\*.*?"[^"]*?)<(number|topic|details|format)>([^"]*?".*?\*)/g, '$1&lt;$2&gt;$3')
    
    // 6. 修复未闭合的HTML标签
    .replace(/<br>/gi, '<br />')
    .replace(/<hr>/gi, '<hr />')
    .replace(/<format>/gi, '&lt;format&gt;')
    .replace(/<\/format>/gi, '&lt;/format&gt;')
    
    // 7. 修复数学公式中的问题
    .replace(/\\text\{([^}]*?)\}/g, (match, content) => {
      // 保护数学公式中的文本
      const safeContent = content.replace(/</g, '&lt;').replace(/>/g, '&gt;')
      return `\\text{${safeContent}}`
    })
    
    // 8. 修复JSON/代码中的引号问题
    .replace(/"(action)"\s*:\s*"(TOOL_NAME)"/g, '"$1": "$2"')
    
    // 9. 修复Mermaid图表相关问题
    .replace(/(```mermaid[\s\S]*?```)\s*<br>/g, '$1\n<br />')
    .replace(/(\bmermaid\s*)\n\s*<br>/g, '$1\n\n<br />')
    
    // 10. 修复行首的比较符号
    .replace(/^(\s*)(<)(\d+)/gm, '$1&lt;$3')
    
    // 11. 修复表格中的数字比较
    .replace(/(\|[^|<]*?)(<)(\d+[^|]*?\|)/g, '$1&lt;$3')
    
    // 12. 修复强调语法中的尖括号
    .replace(/\*([^*]*?)<([^>]*?)>([^*]*?)\*/g, '*$1&lt;$2&gt;$3*')
    .replace(/_([^_]*?)<([^>]*?)>([^_]*?)_/g, '_$1&lt;$2&gt;$3_')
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
      const content = fs.readFileSync(filePath, 'utf-8')
      const processedContent = fixMdxContent(content)
      
      // 只有内容确实发生了变化才写回文件
      if (processedContent !== content) {
        fs.writeFileSync(filePath, processedContent)
        processedCount++
        console.log(`Fixed: ${file}`)
      }
    } catch (error) {
      console.error(`Error processing ${file}:`, error)
    }
  })

  console.log(`🔧 Preprocessed ${processedCount} MDX files to fix syntax issues`)
}

// 运行预处理器
console.log('开始修复MDX文件...')
preprocessMdxFiles('data/blog')
preprocessMdxFiles('data/snippets')
preprocessMdxFiles('data/authors')
console.log('修复完成！') 