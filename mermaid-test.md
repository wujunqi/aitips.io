# Mermaid 文字显示测试

这个页面用于测试Mermaid图表中文字是否能完整显示，特别是底部和边缘的文字。

## 测试图表 1: 复杂流程图

```mermaid
flowchart TB
    subgraph "Cluster 1: Count Sales"
        A["Machine 1: Process 100M records"]
        B["Machine 2: Process 100M records"]
        C["Aggregate Service"]
    end

    A --> D["Local count: {prod1: 500, prod2: 300, ...}"]
    B --> E["Local count: {prod1: 200, prod3: 400, ...}"]
    C --> F["Global count: {prod1: 700, prod2: 300, prod3: 400, ...}"]

    D --> G["Data: Gas Station"]
    E --> H["Data: Convenience Store"]
    F --> I["Data: Restaurant Chain"]
```

## 测试图表 2: 长文本节点

```mermaid
flowchart LR
    A["Incremental Index Processing with Very Long Text That Should Not Be Cut Off"] --> B["Daily Index Updates"]
    B --> C["Weekly Index Consolidation Process"]
    B --> D["Daily Index Backup and Archival System"]
    C --> E["Monthly Index Analysis and Reporting Dashboard"]
    D --> E
```

## 测试图表 3: 垂直布局

```mermaid
flowchart TD
    Start([开始处理]) --> Input["用户输入数据验证"]
    Input --> Validate{"数据格式是否正确?"}
    Validate -->|是| Process["数据处理和转换"]
    Validate -->|否| Error["错误提示: 请检查输入格式"]
    Process --> Save["保存到数据库"]
    Save --> Success["处理成功完成"]
    Error --> End([结束])
    Success --> End
```

## 测试图表 4: 居中测试

```mermaid
flowchart TD
    A[短文本] --> B[中等长度的文本内容]
    B --> C[这是一个非常非常长的文本内容，用来测试文字是否能在节点框内正确居中显示]
    C --> D{决策节点文本}
    D --> E((圆形节点))
    E --> F([圆角矩形节点内容])
```

## 测试图表 5: 不同形状节点

```mermaid
flowchart LR
    A[方形] --> B(圆角矩形)
    B --> C{菱形决策}
    C --> D((圆形))
    D --> E>旗帜形状]
    E --> F[[子程序]]
```

请检查以上图表中的所有文字是否都能完整显示，特别注意：

- ✅ 文字是否在节点框内水平居中（左右居中）
- ✅ 文字是否在节点框内垂直居中（上下居中）
- ✅ 长文本换行后是否仍然居中
- ✅ 不同形状节点（方形、圆形、菱形等）的文字居中
- ✅ 底部节点的文字是否完整显示
- ✅ 边缘节点的文字是否完整显示
- ✅ 子图标题是否完整显示
