'use client'

import { useEffect, useRef, useState, useId } from 'react'
import { useTheme } from 'next-themes'

interface MermaidProps {
  chart: string
}

// 处理 Mermaid 图表，给节点添加引号
function addQuotesToMermaidNodes(chart: string): string {
  // 首先处理 HTML 转义，还原被转义的标签
  let processedChart = chart
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
  
  // 检测图表中主要包含的节点类型
  const hasSquareBrackets = /\[([^\]]+)\]/.test(processedChart)
  const hasCurlyBraces = /\{([^}]+)\}/.test(processedChart)
  
  // 根据检测到的节点类型，只执行一种处理
  switch (true) {
    case hasSquareBrackets && !hasCurlyBraces:
      // 只处理方括号节点 [abc] -> ["abc"]
      return processedChart.replace(/\[([^\]]+)\]/g, '["$1"]')
    
    case hasCurlyBraces && !hasSquareBrackets:
      // 只处理花括号节点 {abc} -> {"abc"}
      return processedChart.replace(/\{([^}]+)\}/g, '{"$1"}')
    
    case hasSquareBrackets && hasCurlyBraces:
      // 如果两种都有，优先处理方括号节点
      return processedChart.replace(/\[([^\]]+)\]/g, '["$1"]')
    
    default:
      // 没有检测到需要处理的节点，返回原图表
      return processedChart
  }
}

export function Mermaid({ chart }: MermaidProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  const { theme } = useTheme()
  const id = useId()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return
    if (ref.current && chart) {
      setIsLoading(true)
      setError(null)
      
      // 处理图表，给节点添加引号
      const processedChart = addQuotesToMermaidNodes(chart)
      
      import('mermaid').then((mermaid) => {
        const isDark = theme === 'dark'
        
        mermaid.default.initialize({
          startOnLoad: false,
          theme: isDark ? 'dark' : 'default',
          securityLevel: 'loose',
          fontFamily: 'var(--font-space-grotesk), system-ui, sans-serif',
          themeVariables: {
            primaryColor: isDark ? '#1e293b' : '#ffffff',
            primaryBorderColor: isDark ? '#60a5fa' : '#3b82f6',
            primaryTextColor: isDark ? '#f1f5f9' : '#1f2937',
            lineColor: isDark ? '#9ca3af' : '#6b7280',
            edgeLabelBackground: isDark ? '#1e293b' : '#ffffff',
            tertiaryColor: isDark ? '#334155' : '#f8fafc',
            background: isDark ? '#0f172a' : '#ffffff',
            secondaryColor: isDark ? '#475569' : '#f1f5f9',
            // 额外的颜色变量
            actorBkg: isDark ? '#1e293b' : '#ffffff',
            actorBorder: isDark ? '#60a5fa' : '#3b82f6',
            actorTextColor: isDark ? '#f1f5f9' : '#1f2937',
            activationBorderColor: isDark ? '#60a5fa' : '#3b82f6',
            activationBkgColor: isDark ? '#334155' : '#f1f5f9',
          },
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: 'cardinal',
          },
          sequence: {
            useMaxWidth: true,
            wrap: true,
            height: 40,
          },
          gantt: {
            useMaxWidth: true,
            leftPadding: 75,
          },
        })
        
        const mermaidId = `mermaid-${id.replace(/:/g, '-')}`
        
        // 使用处理后的图表进行渲染
        mermaid.default.render(mermaidId, processedChart).then(({ svg }) => {
          if (ref.current) {
            ref.current.innerHTML = svg
            setIsLoading(false)
            
            // 应用自定义样式
            const svgElement = ref.current.querySelector('svg')
            if (svgElement) {
              svgElement.style.maxWidth = '100%'
              svgElement.style.height = 'auto'
              svgElement.style.display = 'block'
              svgElement.style.margin = '0 auto'
              svgElement.style.fontFamily = 'var(--font-space-grotesk), system-ui, sans-serif'
            }
            
            // 添加响应式样式
            const flowchartNodes = ref.current.querySelectorAll('.flowchart-link')
            flowchartNodes.forEach((node) => {
              (node as HTMLElement).style.strokeWidth = '2px'
            })
          }
        }).catch((err) => {
          console.error('Mermaid render error:', err)
          setError(err.message)
          setIsLoading(false)
        })
      }).catch((err) => {
        console.error('Failed to load Mermaid:', err)
        setError('Failed to load Mermaid library')
        setIsLoading(false)
      })
    }
  }, [chart, theme, isMounted])

  if (!isMounted) {
    return (
      <div className="my-8 flex justify-center">
        <div className="w-full max-w-5xl overflow-hidden rounded-xl border border-gray-200/80 bg-white/50 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl dark:border-gray-700/50 dark:bg-gray-800/50">
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-3 border-blue-500/30 border-t-blue-500"></div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                正在加载图表...
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="my-6 flex justify-center">
        <div className="w-full max-w-4xl rounded-xl border border-red-200 bg-red-50 p-6 shadow-sm dark:border-red-800 dark:bg-red-950/50">
          <div className="flex items-center text-red-700 dark:text-red-300">
            <svg className="mr-3 h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">图表渲染错误</span>
          </div>
          <p className="mt-3 text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
          <p className="mt-2 text-xs text-red-500 dark:text-red-500">
            请检查 Mermaid 语法是否正确，或者
            <a 
              href="https://mermaid.js.org/syntax/flowchart.html" 
              target="_blank" 
              rel="noopener noreferrer"
              className="ml-1 underline hover:no-underline"
            >
              查看官方文档
            </a>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="my-8 flex justify-center">
      <div className="w-full max-w-5xl overflow-hidden rounded-xl border border-gray-200/80 bg-white/50 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl dark:border-gray-700/50 dark:bg-gray-800/50">
        {isLoading && (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-3 border-blue-500/30 border-t-blue-500"></div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                正在渲染图表...
              </span>
            </div>
          </div>
        )}
        <div 
          ref={ref} 
          className={`p-6 ${isLoading ? 'hidden' : ''}`}
          style={{
            background: theme === 'dark' 
              ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.8) 100%)'
          }}
        />
      </div>
    </div>
  )
}

export default Mermaid 