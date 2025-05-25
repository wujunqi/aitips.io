const fs = require('fs')
const path = require('path')

/**
 * 修复双重引号问题
 */
function fixDoubleQuotes(content) {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/)
  if (!frontmatterMatch) return content
  
  let frontmatter = frontmatterMatch[1]
  
  // 修复双重引号问题
  frontmatter = frontmatter
    // 修复 title: " "text""
    .replace(/^(\s*title):\s*"\s*"([^"]*)""/gm, '$1: "$2"')
    // 修复 date: " "text""
    .replace(/^(\s*date):\s*"\s*"([^"]*)""/gm, '$1: "$2"')
    // 修复 series: " "text""
    .replace(/^(\s*series):\s*"\s*"([^"]*)""/gm, '$1: "$2"')
    // 修复 categories: " "text""
    .replace(/^(\s*categories):\s*"\s*"([^"]*)""/gm, '$1: "$2"')
    // 修复 summary: " "text""
    .replace(/^(\s*summary):\s*"\s*"([^"]*)""/gm, '$1: "$2"')
    
    // 修复tags中的空字符串
    .replace(/,\s*""\s*]/g, ']')
    .replace(/\[\s*""\s*,/g, '[')
    .replace(/,\s*""\s*,/g, ',')
    
    // 修复重复的images路径
    .replace(/^(\s*images):\s*\[\s*"([^"]*)",\s*\]\s*"[^"]*",\s*\]$/gm, '$1:\n  [\n    "$2",\n  ]')
    
    // 确保有authors字段
    .replace(/^(---[\s\S]*?)(\n---)$/m, (match, content, ending) => {
      if (!content.includes('authors:')) {
        return content + '\nauthors: ["default"]' + ending
      }
      return match
    })
  
  return content.replace(frontmatterMatch[0], `---\n${frontmatter}\n---`)
}

/**
 * 处理所有MDX文件
 */
function fixDoubleQuotesInFiles(directory) {
  const fullPath = path.join(__dirname, '..', directory)
  
  if (!fs.existsSync(fullPath)) {
    console.log(`目录不存在: ${fullPath}`)
    return
  }
  
  let fixedCount = 0
  
  function processDirectory(dir) {
    const items = fs.readdirSync(dir)
    
    items.forEach(item => {
      const itemPath = path.join(dir, item)
      const stat = fs.statSync(itemPath)
      
      if (stat.isDirectory()) {
        processDirectory(itemPath)
      } else if (item.endsWith('.mdx') || item.endsWith('.md')) {
        try {
          const content = fs.readFileSync(itemPath, 'utf8')
          const fixedContent = fixDoubleQuotes(content)
          
          if (fixedContent !== content) {
            fs.writeFileSync(itemPath, fixedContent, 'utf8')
            fixedCount++
            console.log(`Double quotes fix: ${item}`)
          }
        } catch (error) {
          console.error(`处理文件 ${itemPath} 时出错:`, error.message)
        }
      }
    })
  }
  
  console.log(`开始修复双重引号 - ${directory}...`)
  processDirectory(fullPath)
  console.log(`🔧 Fixed double quotes in ${fixedCount} files`)
}

// 修复所有MDX文件
fixDoubleQuotesInFiles('data/blog')
fixDoubleQuotesInFiles('data/snippets')

console.log('双重引号修复完成！') 