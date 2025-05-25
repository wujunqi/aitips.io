const fs = require('fs')
const path = require('path')

/**
 * 全面修复YAML frontmatter格式问题
 */
function fixComprehensiveYaml(content) {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/)
  if (!frontmatterMatch) return content
  
  let frontmatter = frontmatterMatch[1]
  
  // 1. 修复破坏的authors字段格式
  frontmatter = frontmatter
    // 修复 authors: "["default",]"
    .replace(/^(\s*authors):\s*"?\[\s*"?([^"]*)"?,?\s*\]"?$/gm, '$1: ["$2"]')
    // 修复 authors: "['default']"
    .replace(/^(\s*authors):\s*"?\['([^']*?)'\]"?$/gm, '$1: ["$2"]')
    // 修复多行authors格式
    .replace(/^(\s*authors):\s*"?\[\s*"([^"]*?)"\s*,?\s*\]"?$/gm, '$1: ["$2"]')
    // 修复完全错误的authors格式
    .replace(/^(\s*authors):\s*"(\[.+?\])"$/gm, '$1: $2')
    // 确保authors有默认值
    .replace(/^(\s*authors):\s*\[\s*\]$/gm, '$1: ["default"]')
    
    // 2. 修复tags字段
    .replace(/^(\s*tags):\s*"?\[(.*?)\]"?$/gm, (match, key, content) => {
      if (!content.trim()) return `${key}: []`
      // 清理标签内容
      const items = content
        .split(',')
        .map(item => item.trim().replace(/^["']|["']$/g, ''))
        .filter(item => item && item !== '')
        .map(item => `"${item}"`)
      return `${key}: [${items.join(', ')}]`
    })
    
    // 3. 修复images字段中的多余逗号
    .replace(/^(\s*images):\s*\[\s*"([^"]*?),?"?\s*,?\s*\]$/gm, (match, key, imagePath) => {
      const cleanPath = imagePath.replace(/,$/, '')
      return `${key}:\n  [\n    "${cleanPath}",\n  ]`
    })
    
    // 4. 修复其他字段的引号问题
    .replace(/^(\s*title):\s*"?'([^']*?)'"?$/gm, '$1: "$2"')
    .replace(/^(\s*date):\s*"?'([^']*?)'"?$/gm, '$1: "$2"')
    .replace(/^(\s*summary):\s*"?'([^']*?)'"?$/gm, '$1: "$2"')
    .replace(/^(\s*series):\s*"?'([^']*?)'"?$/gm, '$1: "$2"')
    .replace(/^(\s*categories):\s*"?'([^']*?)'"?$/gm, '$1: "$2"')
    
    // 5. 确保所有字符串字段都有正确的引号
    .replace(/^(\s*(?:title|date|summary|series|categories)):\s*([^"'\n][^'\n]*?)$/gm, '$1: "$2"')
  
  return content.replace(frontmatterMatch[0], `---\n${frontmatter}\n---`)
}

/**
 * 修复缺少frontmatter的文件
 */
function addMissingFrontmatter(content, filename) {
  // 如果没有frontmatter，添加基本的
  if (!content.match(/^---\n/)) {
    const title = filename.replace(/\.mdx?$/, '').replace(/-/g, ' ')
    const date = new Date().toISOString().split('T')[0]
    
    const frontmatter = `---
title: "${title}"
date: "${date}"
tags: []
categories: "backend"
summary: ""
images:
  [
    "/static/images/banners/74.jpeg",
  ]
authors: ["default"]
---

`
    return frontmatter + content
  }
  
  return content
}

/**
 * 处理所有MDX文件
 */
function fixYamlInFiles(directory) {
  const fullPath = path.join(__dirname, '..', directory)
  
  if (!fs.existsSync(fullPath)) {
    console.log(`目录不存在: ${fullPath}`)
    return
  }
  
  let fixedCount = 0
  let addedFrontmatterCount = 0
  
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
          
          // 检查是否缺少frontmatter
          const needsFrontmatter = !content.match(/^---\n/)
          let newContent = needsFrontmatter 
            ? addMissingFrontmatter(content, item)
            : content
          
          // 修复YAML格式
          const fixedContent = fixComprehensiveYaml(newContent)
          
          if (fixedContent !== content) {
            fs.writeFileSync(itemPath, fixedContent, 'utf8')
            fixedCount++
            if (needsFrontmatter) addedFrontmatterCount++
            console.log(`Comprehensive fix: ${item}`)
          }
        } catch (error) {
          console.error(`处理文件 ${itemPath} 时出错:`, error.message)
        }
      }
    })
  }
  
  console.log(`开始全面YAML修复 - ${directory}...`)
  processDirectory(fullPath)
  console.log(`🔧 Comprehensive fixed YAML in ${fixedCount} files`)
  if (addedFrontmatterCount > 0) {
    console.log(`📝 Added frontmatter to ${addedFrontmatterCount} files`)
  }
}

// 修复所有MDX文件
fixYamlInFiles('data/blog')
fixYamlInFiles('data/snippets')
fixYamlInFiles('data/authors')

console.log('全面YAML修复完成！') 