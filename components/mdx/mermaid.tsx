'use client'

import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'

interface MermaidProps {
  chart: string
  className?: string
}

// 修复括号问题的预处理函数
function preprocessMermaidChart(chartCode: string): string {
  // 如果不是流程图，直接返回
  if (!chartCode.trim().startsWith('flowchart') && !chartCode.trim().startsWith('graph')) {
    return chartCode
  }

  let processedChart = chartCode

  // 处理方括号节点 A[text] -> A["text"]
  processedChart = processedChart.replace(
    /(\b[A-Za-z0-9_]+)(\s*\[)([^\]]*?)(\])/g,
    (match, nodeId, leftBracket, text, rightBracket) => {
      // 如果已经有引号，则保持原样
      if (
        (text.startsWith('"') && text.endsWith('"')) ||
        (text.startsWith("'") && text.endsWith("'"))
      ) {
        return match
      }

      // 如果文本为空，保持原样
      if (text.trim() === '') {
        return match
      }

      // 为文本添加双引号
      return `${nodeId}${leftBracket}"${text}"${rightBracket}`
    }
  )

  return processedChart
}

// 计算流程图中的节点数量
function countFlowchartNodes(chartCode: string): number {
  // 移除注释
  const codeWithoutComments = chartCode.replace(/%%.*%%/g, '')

  // 匹配节点定义模式
  const nodePatterns = [
    /\b\w+\[.*?\]/g, // 方形节点 A[text]
    /\b\w+\(.*?\)/g, // 圆角矩形节点 A(text)
    /\b\w+>\[.*?\]/g, // 旗帜节点 A>[text]
    /\b\w+\{.*?\}/g, // 菱形节点 A{text}
    /\b\w+\[\[.*?\]\]/g, // 子程序节点 A[[text]]
    /\b\w+\[\(.*?\)\]/g, // 圆柱节点 A[(text)]
    /\b\w+\(\(.*?\)\)/g, // 圆形节点 A((text))
    /\b\w+\[\[.*?\]\]/g, // 双边框矩形 A[[text]]
    /\b\w+\[\/.*?\/\]/g, // 平行四边形 A[/text/]
    /\b\w+\[\\.*?\\\]/g, // 反向平行四边形 A[\text\]
    /\b\w+\[\|.*?\|\]/g, // 梯形 A[|text|]
  ]

  // 计算匹配的节点数量
  let nodeCount = 0
  for (const pattern of nodePatterns) {
    const matches = codeWithoutComments.match(pattern)
    if (matches) {
      nodeCount += matches.length
    }
  }

  // 如果没有找到节点，查找裸节点（没有形状定义的节点）
  if (nodeCount === 0) {
    // 查找连接符号来估计节点数量
    const connections = codeWithoutComments.match(/-->/g) || []
    const simpleConnections = codeWithoutComments.match(/--/g) || []
    const nodesFromConnections =
      Math.max(connections.length + simpleConnections.length - connections.length, 0) + 1
    nodeCount = Math.max(nodeCount, nodesFromConnections)
  }

  return nodeCount
}

// 配置接口定义
interface FlowchartConfig {
  scale: number
  nodeSpacing: number
  rankSpacing: number
  fontSize: number
  diagramPadding: number
  containerClass: string
  minNodeWidth: number
}

// 根据节点数量获取合适的配置
function getConfigByNodeCount(nodeCount: number, isVerticalFlow: boolean): FlowchartConfig {
  // 水平流程图默认配置
  const horizontalConfig: FlowchartConfig = {
    scale: 1,
    nodeSpacing: 100,
    rankSpacing: 80,
    fontSize: 14,
    diagramPadding: 20,
    containerClass: 'w-full',
    minNodeWidth: 150,
  }

  // 垂直流程图默认配置
  const verticalConfig: FlowchartConfig = {
    scale: 1,
    nodeSpacing: 50,
    rankSpacing: 60,
    fontSize: 14,
    diagramPadding: 20,
    containerClass: 'w-full',
    minNodeWidth: 140,
  }

  // 根据流向和节点数量选择合适的配置
  return isVerticalFlow ? verticalConfig : horizontalConfig
}

// 获取优化的主题配置
function getOptimizedThemeConfig(isDarkMode: boolean) {
  const baseTheme = {
    fontFamily:
      'Inter, "SF Pro Display", "PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif',
    fontSize: '14px',
  }

  if (isDarkMode) {
    return {
      theme: 'dark' as const,
      themeVariables: {
        ...baseTheme,
        // 深色模式优化配色
        primaryColor: '#1e293b',
        primaryBorderColor: '#60a5fa',
        primaryTextColor: '#f1f5f9',
        lineColor: '#9ca3af',
        edgeLabelBackground: '#1e293b',
        tertiaryColor: '#334155',
        background: '#0f172a',
        secondaryColor: '#475569',
        // 节点特定颜色
        cScale0: '#dcfce7', // 开始节点
        cScale1: '#ffffff', // 普通节点
        cScale2: '#fef3c7', // 决策节点
        cScale3: '#fee2e2', // 错误节点
      },
    }
  } else {
    return {
      theme: 'base' as const,
      themeVariables: {
        ...baseTheme,
        // 浅色模式优化配色
        primaryColor: '#ffffff',
        primaryBorderColor: '#3b82f6',
        primaryTextColor: '#1f2937',
        lineColor: '#6b7280',
        edgeLabelBackground: '#ffffff',
        tertiaryColor: '#f8fafc',
        background: '#ffffff',
        secondaryColor: '#f1f5f9',
        // 节点特定颜色
        cScale0: '#dcfce7', // 开始节点 - 绿色
        cScale1: '#ffffff', // 普通节点 - 白色
        cScale2: '#fef3c7', // 决策节点 - 黄色
        cScale3: '#fee2e2', // 错误节点 - 红色
      },
    }
  }
}

export function Mermaid({ chart, className = '' }: MermaidProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isClient, setIsClient] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [renderError, setRenderError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    setIsClient(true)

    // 检测暗色模式
    if (typeof window !== 'undefined') {
      const isDark =
        window.matchMedia('(prefers-color-scheme: dark)').matches ||
        document.documentElement.classList.contains('dark')
      setIsDarkMode(isDark)

      // 监听暗色模式变化
      const darkModeListener = (e: MediaQueryListEvent) => setIsDarkMode(e.matches)
      const classObserver = new MutationObserver(() => {
        const isDark = document.documentElement.classList.contains('dark')
        setIsDarkMode(isDark)
      })

      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', darkModeListener)
      classObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
      })

      return () => {
        window
          .matchMedia('(prefers-color-scheme: dark)')
          .removeEventListener('change', darkModeListener)
        classObserver.disconnect()
      }
    }
  }, [])

  useEffect(() => {
    if (!isClient || !ref.current) return

    // 重置错误状态
    setRenderError(null)

    // 清除之前的内容
    ref.current.innerHTML = ''

    // 预处理图表代码，修复括号问题
    const processedChart = preprocessMermaidChart(chart)

    // 检测是否是流程图
    const isFlowchart =
      processedChart.trim().startsWith('flowchart') || processedChart.trim().startsWith('graph')
    const isVerticalFlow =
      processedChart.includes('flowchart TB') ||
      processedChart.includes('flowchart TD') ||
      processedChart.includes('graph TB') ||
      processedChart.includes('graph TD')

    // 获取节点数量和对应配置
    const nodeCount = isFlowchart ? countFlowchartNodes(processedChart) : 0
    const config = getConfigByNodeCount(nodeCount, isVerticalFlow)

    // 获取优化的主题配置
    const themeConfig = getOptimizedThemeConfig(isDarkMode)

    // 初始化 Mermaid
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      maxTextSize: 90000,
      ...themeConfig,
      flowchart: {
        useMaxWidth: false, // 改为false，让图表使用实际所需的宽度
        htmlLabels: true,
        curve: 'cardinal',
        diagramPadding: config.diagramPadding + 20, // 增加更多padding
        nodeSpacing: config.nodeSpacing,
        rankSpacing: config.rankSpacing,
        padding: 30, // 增加内边距确保内容不被截断
      },
      sequence: {
        useMaxWidth: false,
        wrap: true,
        diagramMarginX: 20,
        diagramMarginY: 20, // 增加上下边距
      },
      gantt: {
        useMaxWidth: false,
        leftPadding: 150,
        gridLineStartPadding: 35,
        fontSize: 12,
        sectionFontSize: 14,
      },
      journey: {
        useMaxWidth: false,
        diagramMarginX: 20,
        diagramMarginY: 20,
      },
      logLevel: 1,
    })

    const renderChart = async () => {
      if (!ref.current) return

      try {
        // 生成唯一 ID
        const id = `mermaid-${Math.random().toString(36).substring(2, 9)}`

        // 添加 init 指令来覆盖全局设置
        let finalChart = processedChart
        if (!processedChart.includes('%%{init:')) {
          finalChart = `%%{init: ${JSON.stringify(themeConfig)}}%%\n${processedChart}`
        }

        // 渲染图表
        const { svg } = await mermaid.render(id, finalChart)
        ref.current.innerHTML = svg

        // 等待DOM更新后调整尺寸
        await new Promise((resolve) => setTimeout(resolve, 50))

        // 后处理 - 应用自定义样式
        const svgElement = ref.current.querySelector('svg')
        if (svgElement) {
          // 设置基本样式
          svgElement.style.maxWidth = '100%'
          svgElement.style.margin = '0 auto'
          svgElement.style.display = 'block'

          // 获取SVG的实际内容区域 - 使用更大的padding确保内容不被截断
          const bbox = svgElement.getBBox()
          const padding = 40 // 增加更多内边距

          // 设置合适的viewBox和尺寸，确保所有内容都可见
          const newWidth = bbox.width + padding * 2
          const newHeight = bbox.height + padding * 2

          // 移除所有可能限制尺寸的属性
          svgElement.removeAttribute('width')
          svgElement.removeAttribute('height')
          svgElement.style.width = '100%'
          svgElement.style.height = 'auto'
          svgElement.style.maxHeight = 'none'

          // 设置viewBox确保所有内容可见
          svgElement.setAttribute(
            'viewBox',
            `${bbox.x - padding} ${bbox.y - padding} ${newWidth} ${newHeight}`
          )
          svgElement.setAttribute('preserveAspectRatio', 'xMidYMid meet')

          // 应用缩放
          if (config.scale !== 1) {
            svgElement.style.transform = `scale(${config.scale})`
            svgElement.style.transformOrigin = 'center top'
          }

          // 针对流程图的特殊处理
          if (isFlowchart) {
            // 简化文本居中处理
            const labelDivs = svgElement.querySelectorAll('.node .label div')
            labelDivs.forEach((labelDiv: HTMLElement) => {
              const text = labelDiv.textContent || ''

              // 清除所有可能干扰的样式
              labelDiv.style.position = 'static'
              labelDiv.style.transform = 'none'
              labelDiv.style.margin = '0'
              labelDiv.style.padding = '2px 4px'
              labelDiv.style.textAlign = 'center'
              labelDiv.style.fontWeight = '500'
              labelDiv.style.fontSize = '14px'
              labelDiv.style.lineHeight = '1.4'
              labelDiv.style.overflow = 'visible'
              labelDiv.style.width = 'auto'
              labelDiv.style.height = 'auto'
              labelDiv.style.maxWidth = '95%'

              // 为长文本添加特殊标记和样式
              if (text.length > 30) {
                labelDiv.setAttribute('data-long-text', 'true')
                labelDiv.style.whiteSpace = 'normal'
                labelDiv.style.wordBreak = 'break-word'
                labelDiv.style.lineHeight = '1.3'
                labelDiv.style.maxWidth = '90%'
              } else {
                labelDiv.removeAttribute('data-long-text')
                labelDiv.style.whiteSpace = 'nowrap'
              }

              // 设置颜色
              if (isDarkMode) {
                labelDiv.style.color = '#f1f5f9'
              } else {
                labelDiv.style.color = '#1f2937'
              }
            })

            // 处理text元素居中
            const allTexts = svgElement.querySelectorAll('text')
            allTexts.forEach((textElement: SVGTextElement) => {
              textElement.setAttribute('text-anchor', 'middle')
              textElement.setAttribute('dominant-baseline', 'central')
            })

            // 优化连接线的显示
            const edges = svgElement.querySelectorAll('.edgePath path')
            edges.forEach((path: SVGPathElement) => {
              path.style.strokeWidth = '2px'
            })

            // 使用多次重新计算确保尺寸正确
            const recalculateSize = (attempt = 0) => {
              if (attempt > 3) return // 最多尝试3次

              setTimeout(
                () => {
                  try {
                    // 强制重新布局
                    svgElement.style.visibility = 'hidden'
                    void svgElement.getBoundingClientRect()
                    svgElement.style.visibility = 'visible'

                    // 获取所有可能的边界框
                    const svgBbox = svgElement.getBBox()
                    const allElements = svgElement.querySelectorAll('*')
                    let minX = svgBbox.x,
                      minY = svgBbox.y
                    let maxX = svgBbox.x + svgBbox.width
                    let maxY = svgBbox.y + svgBbox.height

                    // 检查所有子元素的边界
                    allElements.forEach((el) => {
                      try {
                        if ('getBBox' in el && typeof el.getBBox === 'function') {
                          const elBbox = el.getBBox()
                          minX = Math.min(minX, elBbox.x)
                          minY = Math.min(minY, elBbox.y)
                          maxX = Math.max(maxX, elBbox.x + elBbox.width)
                          maxY = Math.max(maxY, elBbox.y + elBbox.height)
                        }
                      } catch (e) {
                        // 某些元素可能无法获取bbox，忽略
                      }
                    })

                    const totalWidth = maxX - minX
                    const totalHeight = maxY - minY
                    const largePadding = 50 // 使用更大的padding

                    const finalWidth = totalWidth + largePadding * 2
                    const finalHeight = totalHeight + largePadding * 2

                    svgElement.setAttribute(
                      'viewBox',
                      `${minX - largePadding} ${minY - largePadding} ${finalWidth} ${finalHeight}`
                    )

                    // 确保容器高度适应内容
                    if (ref.current) {
                      ref.current.style.minHeight = 'auto'
                      ref.current.style.height = 'auto'
                    }

                    // 如果还有内容被截断，再次尝试
                    if (attempt < 2) {
                      recalculateSize(attempt + 1)
                    }
                  } catch (error) {
                    console.warn('Failed to update SVG dimensions:', error)
                  }
                },
                100 + attempt * 100
              ) // 每次尝试增加延迟
            }

            recalculateSize(0)
          }
        }

        // 重置重试计数
        setRetryCount(0)
      } catch (error) {
        console.error('Mermaid rendering error:', error)
        setRenderError(error.message)

        // 尝试使用不同的预处理方式重试
        if (retryCount < 2) {
          setRetryCount((prev) => prev + 1)

          // 使用更简单的预处理方式
          if (retryCount === 0) {
            ref.current.innerHTML = `
              <div class="flex items-center justify-center min-h-[100px] text-gray-500">
                <div class="animate-spin w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full mr-2"></div>
                正在尝试备用渲染方式...
              </div>
            `

            setTimeout(async () => {
              try {
                const id = `mermaid-retry-${Math.random().toString(36).substring(2, 9)}`
                const simplifiedChart = chart.replace(/\(/g, '&#40;').replace(/\)/g, '&#41;')

                const { svg } = await mermaid.render(
                  id,
                  `%%{init: {"securityLevel": "loose"}}%%\n${simplifiedChart}`
                )
                if (ref.current) ref.current.innerHTML = svg
              } catch (retryError) {
                console.error('Retry failed:', retryError)
              }
            }, 500)

            return
          }
        }

        // 显示错误信息
        ref.current.innerHTML = `
          <div class="error-container">
            <div class="flex items-center text-red-700 dark:text-red-300 mb-3">
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
              </svg>
              <span class="font-semibold">Mermaid 渲染错误</span>
            </div>
            <pre class="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-3 rounded-md mb-4 overflow-x-auto">${error.message}</pre>
            <details class="mb-4">
              <summary class="cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                查看原始代码
              </summary>
              <pre class="mt-2 text-xs bg-gray-100 dark:bg-gray-800 p-3 rounded-md overflow-x-auto text-gray-600 dark:text-gray-400">${chart}</pre>
            </details>
            <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-md p-4">
              <div class="flex items-center text-blue-800 dark:text-blue-300 mb-2">
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                </svg>
                <span class="font-medium">解决方案建议</span>
              </div>
              <ul class="text-sm text-blue-700 dark:text-blue-400 space-y-1">
                <li>• 将包含括号的文本用双引号包围：<code class="bg-blue-100 dark:bg-blue-800 px-1 rounded">A["文本(括号)"]</code></li>
                <li>• 检查节点ID和连接语法是否正确</li>
                <li>• 避免在节点文本中使用特殊字符</li>
                <li>• 确保图表语法符合 Mermaid 规范</li>
              </ul>
            </div>
          </div>
        `
      }
    }

    renderChart()
  }, [chart, isClient, isDarkMode, className, retryCount])

  if (!isClient) {
    return (
      <div className={`mermaid-placeholder ${className}`}>
        <div className="flex min-h-[200px] items-center justify-center">
          <div className="text-center">
            <div className="border-3 mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-blue-500 border-t-transparent"></div>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
              加载 Mermaid 图表中...
            </span>
          </div>
        </div>
      </div>
    )
  }

  return <div ref={ref} className={`mermaid-container ${className}`} />
}
