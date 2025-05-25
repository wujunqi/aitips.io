/**
 * 内容预处理插件
 * 在所有其他remark插件之前运行，修复可能导致MDX解析失败的问题
 */
export function remarkPreprocessContent() {
  return (tree: any, file: any) => {
    // 如果有原始内容，先处理它
    if (file.value && typeof file.value === 'string') {
      file.value = fixMdxSyntaxIssues(file.value)
    }
    
    // 也处理其他可能的内容字段
    if (file.contents && typeof file.contents === 'string') {
      file.contents = fixMdxSyntaxIssues(file.contents)
    }
    
    // 设置一个标记，表示内容已经被预处理过
    if (!file.data) file.data = {}
    file.data.preprocessed = true
  }
}

function fixMdxSyntaxIssues(content: string): string {
  // 简化处理，仅保留最基本的HTML标签修复
  return content
    .replace(/<br>/gi, '<br />')
    .replace(/<hr>/gi, '<hr />')
} 