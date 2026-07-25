---
category: Components
group: 数据展示
title: Segmented
subtitle: 分段控制器
description: 用于展示多个选项并允许用户选择其中单个选项。
---

自 `antd@4.20.0` 版本开始提供该组件。

## 何时使用 {#when-to-use}

- 用于展示多个选项并允许用户选择其中单个选项；
- 当切换选中选项时，关联区域的内容会发生变化。

## 代码演示 {#examples}


<demo src="./demo/basic.tsx">基本</demo>
<demo src="./demo/vertical.tsx" version="5.21.0">垂直方向</demo>
<demo src="./demo/block.tsx">Block 分段选择器</demo>
<demo src="./demo/shape.tsx" version="5.24.0">胶囊形状</demo>
<demo src="./demo/disabled.tsx">不可用</demo>
<demo src="./demo/controlled.tsx">受控模式</demo>
<demo src="./demo/custom.tsx">自定义渲染</demo>
<demo src="./demo/dynamic.tsx">动态数据</demo>
<demo src="./demo/size.tsx">三种大小</demo>
<demo src="./demo/with-icon.tsx">设置图标</demo>
<demo src="./demo/icon-only.tsx">只设置图标</demo>
<demo src="./demo/with-name.tsx" version="5.23.0">配合 name 使用</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">自定义语义结构的样式和类</demo>
<demo src="./demo/controlled-two.tsx" debug>受控同步模式</demo>
<demo src="./demo/size-consistent.tsx" debug>统一高度</demo>
<demo src="./demo/componentToken.tsx" debug>自定义组件 Token</demo>

## API

通用属性参考：[通用属性](/docs/react/common-props)

> 自 `antd@4.20.0` 版本开始提供该组件。

### Segmented

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn#component-config) |
| --- | --- | --- | --- | --- | --- |
| block | 将宽度调整为父元素宽度的选项 | boolean | false |  | × |
| classNames | 用于自定义 Segmented 组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - |  | 6.0.0 |
| defaultValue | 默认选中的值 | string \| number | `options` 首项的值 |  | × |
| disabled | 是否禁用 | boolean | false |  | × |
| onChange | 选项变化时的回调函数 | function(value: string \| number) |  |  | × |
| options | 数据化配置选项内容 | string\[] \| number\[] \| SegmentedItemType\[] | [] |  | × |
| orientation | 排列方向 | `horizontal` \| `vertical` | `horizontal` |  | × |
| size | 控件尺寸 | `large` \| `medium` \| `small` | `medium` |  | × |
| styles | 用于自定义 Segmented 组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom) , CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom) , CSSProperties> | - |  | 6.0.0 |
| vertical | 排列方向，与 `orientation` 同时存在，以 `orientation` 优先 | boolean | `false` | 5.21.0 | × |
| value | 当前选中的值 | string \| number |  |  | × |
| shape | 形状 | `default` \| `round` | `default` | 5.24.0 | × |
| name | Segmented 下所有 `input[type="radio"]` 的 `name` 属性。若未设置，则将回退到随机生成的名称 | string |  | 5.23.0 | × |

### SegmentedItemType

| 属性 | 描述 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| className | 自定义类名 | string | - |  |
| disabled | 分段项的禁用状态 | boolean | false |  |
| icon | 分段项的显示图标 | ReactNode | - |  |
| label | 分段项的显示文本 | ReactNode | - |  |
| tooltip | 分段项的工具提示 | string \| [TooltipProps](../tooltip/index.zh-CN.md#api) | - |  |
| value | 分段项的值 | string \| number | - |  |

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Segmented"></ComponentTokenTable>
