const fs = require('fs')
const path = require('path')

/**
 * 修复被破坏的YAML frontmatter（移除多余的引号）
 */
function fixBrokenYamlFrontmatter(content) {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/)
  if (!frontmatterMatch) return content
  
  let frontmatter = frontmatterMatch[1]
  
  // 移除多重引号包围的问题
  frontmatter = frontmatter
    // 修复多重引号问题 (""""text"""" -> "text")
    .replace(/^(\s*\w+):\s*"{3,}([^"]*?)"{3,}$/gm, '$1: "$2"')
    .replace(/^(\s*\w+):\s*"{2}([^"]*?)"{2}$/gm, '$1: "$2"')
    
    // 修复数组格式问题
    .replace(/^(\s*tags):\s*\[([^\]]*),?\s*\]$/gm, (match, key, content) => {
      // 清理并格式化tags数组
      const cleaned = content.replace(/"/g, '').trim()
      if (!cleaned) return `${key}: []`
      const items = cleaned.split(',').map(item => `"${item.trim()}"`)
      return `${key}: [${items.join(', ')}]`
    })
    
    .replace(/^(\s*authors):\s*\[([^\]]*),?\s*\]$/gm, (match, key, content) => {
      // 清理并格式化authors数组
      const cleaned = content.replace(/"/g, '').trim()
      if (!cleaned) return `${key}: ["default"]`
      const items = cleaned.split(',').map(item => `"${item.trim()}"`).filter(item => item !== '""')
      return `${key}: [${items.join(', ')}]`
    })
    
    // 修复images字段 - 转换为多行格式
    .replace(/^(\s*images):\s*"?\[?\s*([^\]]*?)\s*\]?"?$/gm, (match, key, content) => {
      const cleaned = content.replace(/"/g, '').trim()
      if (!cleaned || cleaned === '["' || cleaned === '[') {
        return `${key}:\n  [\n    "/static/images/banners/74.jpeg",\n  ]`
      }
      const imagePath = cleaned.replace(/^\[|\]$/g, '').trim()
      return `${key}:\n  [\n    "${imagePath}",\n  ]`
    })
    
    // 修复数组和对象的引号问题
    .replace(/:\s*""\[(.*?)\]""/g, ': [$1]')
    .replace(/:\s*""\[""(.*?)""\]""/g, ': ["$1"]')
    .replace(/:\s*""\[""/g, ': ["')
    
    // 移除不必要的引号包围
    .replace(/^(\s*date):\s*"""([^"]*?)"""$/gm, '$1: "$2"')
    .replace(/^(\s*tags):\s*""(\[.*?\])""$/gm, '$1: $2')
    .replace(/^(\s*series):\s*"""([^"]*?)"""$/gm, '$1: "$2"')
    .replace(/^(\s*categories):\s*"""([^"]*?)"""$/gm, '$1: "$2"')
    .replace(/^(\s*summary):\s*"""([^"]*?)"""$/gm, '$1: "$2"')
  
  return content.replace(frontmatterMatch[0], `---\n${frontmatter}\n---`)
}

function fixYamlInFiles(contentDir = 'data/blog') {
  const blogDir = path.join(process.cwd(), contentDir)
  
  if (!fs.existsSync(blogDir)) {
    console.log(`Directory ${blogDir} does not exist, skipping`)
    return
  }

  const files = fs.readdirSync(blogDir).filter(file => file.endsWith('.mdx'))
  let processedCount = 0

  files.forEach(file => {
    const filePath = path.join(blogDir, file)
    try {
      let content = fs.readFileSync(filePath, 'utf-8')
      const processedContent = fixBrokenYamlFrontmatter(content)
      
      if (processedContent !== content) {
        fs.writeFileSync(filePath, processedContent)
        processedCount++
        console.log(`Fixed YAML: ${file}`)
      }
    } catch (error) {
      console.error(`Error processing ${file}:`, error)
    }
  })

  console.log(`🔧 Fixed YAML frontmatter in ${processedCount} files`)
}

// 运行YAML修复
console.log('开始修复YAML frontmatter...')
fixYamlInFiles('data/blog')
fixYamlInFiles('data/snippets')  
fixYamlInFiles('data/authors')
console.log('YAML修复完成！') 