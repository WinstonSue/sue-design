---
category: Components
title: EditableText
subtitle: 可编辑文本
description: 展示文本，并支持行内编辑、复制与省略。
group:
  title: 数据展示
  order: 12
---

## 何时使用 {#when-to-use}

- 需要在列表、详情页中直接编辑短文本时
- 需要复制 / 省略展示时

与 Vue 包 `@sue/design-web-vue` 的 `EditableText` / `EditableParagraph` 对齐。

## 代码演示 {#examples}

<demo src="./demo/basic.tsx">基本用法</demo>

## API

### EditableText

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| level | 标题级别，对应 `h1` ~ `h5` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| editable | 是否可编辑 | boolean \| object | - |
| copyable | 是否可复制 | boolean \| object | - |
| ellipsis | 自动溢出省略 | boolean \| object | - |

可通过 `ConfigProvider` 的 `editableText` 配置默认 `className` / `style`。

### EditableParagraph

与 `EditableText` 类似，默认块级段落容器。
