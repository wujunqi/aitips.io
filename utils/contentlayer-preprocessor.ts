import fs from 'fs'
import path from 'path'

/**
 * 在Contentlayer处理之前预处理MDX文件内容
 * 修复可能导致解析错误的语法问题
 */
export function preprocessMdxFiles(contentDir: string = 'data/blog') {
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
      }
    } catch (error) {
      console.error(`Error processing ${file}:`, error)
    }
  })

  console.log(`🔧 Preprocessed ${processedCount} MDX files to fix syntax issues`)
}

function fixMdxContent(content: string): string {
  // 简化处理，仅保留最基本的HTML标签修复
  return content
    .replace(/<br>/gi, '<br />')
    .replace(/<hr>/gi, '<hr />')
}

// 导出一个可以在构建时调用的函数
export function runPreprocessor() {
  if (process.env.NODE_ENV !== 'production') {
    preprocessMdxFiles('data/blog')
    preprocessMdxFiles('data/snippets')
    preprocessMdxFiles('data/authors')
  }
} 