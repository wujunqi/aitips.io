import type { MDXComponents } from 'mdx/types'
import React from 'react'
import ReactDOM from 'react-dom'
import * as _jsx_runtime from 'react/jsx-runtime'

export interface MDXLayoutRenderer {
  code: string
  components?: MDXComponents
  [key: string]: unknown
}

function getMDXComponent(
  code: string,
  globals: Record<string, unknown> = {}
): React.ComponentType<any> {
  // 定义 LaTeX 数学函数，避免 MDX 编译错误
  const mathFunctions = {
    Decrypt: 'Decrypt', // LaTeX \text{Decrypt} 函数
    Encrypt: 'Encrypt', // LaTeX \text{Encrypt} 函数  
    Hash: 'Hash',       // LaTeX \text{Hash} 函数
    HMAC: 'HMAC',       // LaTeX \text{HMAC} 函数
    // 可以根据需要添加更多数学函数
  }
  
  // 添加常用的编程概念和关键词，避免 MDX 编译错误
  const commonConcepts = {
    memory: 'memory',
    storage: 'storage',
    database: 'database',
    monitoring: 'monitoring',
    metrics: 'metrics',
    latency: 'latency',
    traffic: 'traffic',
    errors: 'errors',
    saturation: 'saturation',
  }
  
  let scope = { 
    React, 
    ReactDOM, 
    _jsx_runtime, 
    ...mathFunctions, 
    ...commonConcepts, 
    ...globals 
  }
  let fn = new Function(...Object.keys(scope), code)
  return fn(...Object.values(scope)).default
}

// TS transpile it to a require which causes ESM error
// Copying the function from contentlayer as a workaround
// Copy of https://github.com/contentlayerdev/contentlayer/blob/main/packages/next-contentlayer/src/hooks/useMDXComponent.ts
export function useMDXComponent(
  code: string,
  globals: Record<string, unknown> = {}
): React.ComponentType<any> {
  return React.useMemo(() => getMDXComponent(code, globals), [code, globals])
}

export function MDXLayoutRenderer({ code, components, ...rest }: MDXLayoutRenderer) {
  let Mdx = useMDXComponent(code)
  return <Mdx components={components} {...rest} />
}
