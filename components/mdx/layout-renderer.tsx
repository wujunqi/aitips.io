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
    // 数据库和查询相关
    query: 'query',
    queries: 'queries',
    sql: 'sql',
    nosql: 'nosql',
    // 注意：避免使用 'index' 因为它是 JavaScript 中的常用变量名
    idx: 'idx',
    indexes: 'indexes',
    schema: 'schema',
    table: 'table',
    tables: 'tables',
    row: 'row',
    rows: 'rows',
    column: 'column',
    columns: 'columns',
    // 系统和网络相关
    server: 'server',
    servers: 'servers',
    client: 'client',
    clients: 'clients',
    node: 'node',
    nodes: 'nodes',
    cluster: 'cluster',
    clusters: 'clusters',
    network: 'network',
    api: 'api',
    apis: 'apis',
    endpoint: 'endpoint',
    endpoints: 'endpoints',
    // AI/ML 相关
    model: 'model',
    models: 'models',
    training: 'training',
    inference: 'inference',
    embedding: 'embedding',
    embeddings: 'embeddings',
    vector: 'vector',
    vectors: 'vectors',
    tensor: 'tensor',
    tensors: 'tensors',
    llm: 'llm',
    rag: 'rag',
    // 编程相关 - 避免使用 JavaScript 关键字
    func: 'func',
    functions: 'functions',
    method: 'method',
    methods: 'methods',
    cls: 'cls',
    classes: 'classes',
    obj: 'obj',
    objects: 'objects',
    arr: 'arr',
    arrays: 'arrays',
    str: 'str',
    strings: 'strings',
    integer: 'integer',
    integers: 'integers',
    bool: 'bool',
    booleans: 'booleans',
    // 常用技术术语
    algorithm: 'algorithm',
    algorithms: 'algorithms',
    data: 'data',
    dataset: 'dataset',
    datasets: 'datasets',
    feature: 'feature',
    features: 'features',
    parameter: 'parameter',
    parameters: 'parameters',
    config: 'config',
    configuration: 'configuration',
    service: 'service',
    services: 'services',
    process: 'process',
    processes: 'processes',
    thread: 'thread',
    threads: 'threads',
    task: 'task',
    tasks: 'tasks',
    job: 'job',
    jobs: 'jobs',
    pipeline: 'pipeline',
    pipelines: 'pipelines',
    workflow: 'workflow',
    workflows: 'workflows',
  }
  
  // 添加常用的数学变量和索引变量，避免 LaTeX 公式中的变量被误认为 JS 变量
  const mathVariables = {
    i: 'i',
    j: 'j',
    k: 'k',
    m: 'm',
    n: 'n',
    p: 'p',
    q: 'q',
    r: 'r',
    s: 's',
    t: 't',
    u: 'u',
    v: 'v',
    w: 'w',
    x: 'x',
    y: 'y',
    z: 'z',
    a: 'a',
    b: 'b',
    c: 'c',
    d: 'd',
    e: 'e',
    f: 'f',
    g: 'g',
    h: 'h',
    l: 'l',
    o: 'o',
    // 常用的组合变量
    ij: 'ij',
    ji: 'ji',
    ik: 'ik',
    jk: 'jk',
    tx: 'tx',
    pq: 'pq',
    xy: 'xy',
    // 下标变量
    i1: 'i1',
    i2: 'i2',
    j1: 'j1',
    j2: 'j2',
    x1: 'x1',
    x2: 'x2',
    y1: 'y1',
    y2: 'y2',
    // 希腊字母
    alpha: 'alpha',
    beta: 'beta',
    gamma: 'gamma',
    delta: 'delta',
    epsilon: 'epsilon',
    theta: 'theta',
    lambda: 'lambda',
    mu: 'mu',
    sigma: 'sigma',
    omega: 'omega',
    pi: 'pi',
    phi: 'phi',
    psi: 'psi',
    // 常用数学符号
    inf: 'inf',
    max: 'max',
    min: 'min',
    sum: 'sum',
    prod: 'prod',
    exp: 'exp',
    log: 'log',
    ln: 'ln',
    sin: 'sin',
    cos: 'cos',
    tan: 'tan',
  }
  
  let scope = { 
    React, 
    ReactDOM, 
    _jsx_runtime, 
    ...mathFunctions, 
    ...commonConcepts,
    ...mathVariables,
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
