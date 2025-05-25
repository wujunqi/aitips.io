const fs = require('fs')
const path = require('path')

/**
 * 最终修复YAML frontmatter格式问题
 */
function fixFinalYamlIssues(content) {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/)
  if (!frontmatterMatch) return content
  
  let frontmatter = frontmatterMatch[1]
  
  // 修复tags字段的引号问题
  frontmatter = frontmatter
    // 修复被错误加引号的tags数组
    .replace(/^(\s*tags):\s*"(\[.*?\])"$/gm, '$1: $2')
    // 修复多行tags数组问题
    .replace(/^(\s*tags):\s*"\[([^\]]*)\n\s*\]"$/gm, (match, key, content) => {
      const items = content.split(',').map(item => `"${item.trim().replace(/"/g, '')}"`).filter(item => item !== '""')
      return `${key}: [${items.join(', ')}]`
    })
    
    // 修复images字段的重复问题
    .replace(/^(\s*images):\s*\[\s*([^\]]*?)\s*\]\s*([^\n]*)\s*\]$/gm, (match, key, content, extra) => {
      // 只保留第一个图片路径
      const imagePath = content.replace(/"/g, '').trim()
      if (imagePath) {
        return `${key}:\n  [\n    "${imagePath}",\n  ]`
      }
      return `${key}:\n  [\n    "/static/images/banners/74.jpeg",\n  ]`
    })
    
    // 修复重复的images行
    .replace(/^(\s*images:[\s\S]*?\])\s*"[^"]*",?\s*\]$/gm, '$1')
    
    // 移除空的tags项
    .replace(/^(\s*tags):\s*\[([^\]]*),\s*""\s*\]/gm, (match, key, content) => {
      const items = content.split(',').map(item => item.trim()).filter(item => item && item !== '""')
      return `${key}: [${items.join(', ')}]`
    })
  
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
      const processedContent = fixFinalYamlIssues(content)
      
      if (processedContent !== content) {
        fs.writeFileSync(filePath, processedContent)
        processedCount++
        console.log(`Final fix: ${file}`)
      }
    } catch (error) {
      console.error(`Error processing ${file}:`, error)
    }
  })

  console.log(`🔧 Final fixed YAML in ${processedCount} files`)
}

// 运行最终YAML修复
console.log('开始最终YAML修复...')
fixYamlInFiles('data/blog')
fixYamlInFiles('data/snippets')  
fixYamlInFiles('data/authors')
console.log('最终YAML修复完成！') 