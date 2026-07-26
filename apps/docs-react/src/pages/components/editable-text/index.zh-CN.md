---
category: Components
group: 通用
title: EditableText
subtitle: 可编辑文本
description: 支持编辑、复制和省略的文本与段落组件。
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*MLt3R6m9huoAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*LT2jR41Uj2EAAAAAAAAAAAAADrJ8AQ/original
---

## 何时使用 {#when-to-use}

- 当行内文本或标题需要编辑、复制、省略等交互时使用。
- 当段落内容需要编辑、复制或多行省略等交互时使用。

## 代码演示 {#examples}

<demo src="./demo/basic.tsx">基本</demo>
<demo src="./demo/title.tsx">标题级别</demo>
<demo src="./demo/text.tsx">文本样式</demo>
<demo src="./demo/editable.tsx">可编辑</demo>
<demo src="./demo/copyable.tsx">可复制</demo>
<demo src="./demo/ellipsis.tsx">省略号</demo>
<demo src="./demo/ellipsis-controlled.tsx">受控省略展开/收起</demo>
<demo src="./demo/ellipsis-middle.tsx">省略中间</demo>
<demo src="./demo/suffix.tsx">后缀</demo>

## API

通用属性参考：[通用属性](/docs/react/common-props)

### EditableText {#editable-text}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - | - |
| code | 添加代码样式 | boolean | false | - |
| copyable | 是否可拷贝，为对象时可进行各种自定义 | boolean \| [copyable](#copyable) | false | - |
| delete | 添加删除线样式 | boolean | false | - |
| disabled | 禁用文本 | boolean | false | - |
| editable | 是否可编辑，为对象时可对编辑进行控制 | boolean \| [editable](#editable) | false | - |
| ellipsis | 自动溢出省略，为对象时可设置省略行数、是否可展开、添加后缀等 | boolean \| [ellipsis](#ellipsis) | false | - |
| keyboard | 添加键盘样式 | boolean | false | - |
| level | 标题级别。不传时渲染为 `span`，传入 `1`–`5` 时渲染为 `h1`–`h5` | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | - | - |
| mark | 添加标记样式 | boolean | false | - |
| strong | 是否加粗 | boolean | false | - |
| italic | 是否斜体 | boolean | false | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| type | 文本类型 | `secondary` \| `success` \| `warning` \| `danger` | - | - |
| underline | 添加下划线样式 | boolean | false | - |
| onClick | 点击时的回调 | (event: MouseEvent) =&gt; void | - | - |

### EditableParagraph {#editable-paragraph}

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - |
| code | 添加代码样式 | boolean | false |
| copyable | 是否可拷贝，为对象时可进行各种自定义 | boolean \| [copyable](#copyable) | false |
| delete | 添加删除线样式 | boolean | false |
| disabled | 禁用文本 | boolean | false |
| editable | 是否可编辑，为对象时可对编辑进行控制 | boolean \| [editable](#editable) | false |
| ellipsis | 自动溢出省略，为对象时可设置省略行数、是否可展开、添加后缀等 | boolean \| [ellipsis](#ellipsis) | false |
| mark | 添加标记样式 | boolean | false |
| strong | 是否加粗 | boolean | false |
| italic | 是否斜体 | boolean | false |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |
| type | 文本类型 | `secondary` \| `success` \| `warning` \| `danger` | - |
| underline | 添加下划线样式 | boolean | false |
| onClick | 点击时的回调 | (event: MouseEvent) =&gt; void | - |

## 类型 {#types}

### copyable

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| format | 剪切板数据的 MIME Type | 'text/plain' \| 'text/html' | - |
| icon | 自定义拷贝图标：\[默认图标, 拷贝后的图标] | \[ReactNode, ReactNode] | - |
| text | 拷贝到剪切板里的文本 | string \| (() =&gt; string \| Promise&lt;string&gt;) | - |
| tooltips | 自定义提示文案，为 false 时隐藏文案 | \[ReactNode, ReactNode] | \[`复制`, `复制成功`] |
| tabIndex | 自定义复制按钮的 tabIndex | number | 0 |
| onCopy | 拷贝成功的回调函数 | (event?: MouseEvent) =&gt; void | - |

### editable

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| autoSize | `autoSize` 属性的 textarea | boolean \| &#123; minRows: number, maxRows: number &#125; | - |
| editing | 控制是否是编辑中状态 | boolean | false |
| enterIcon | 在编辑段中自定义 enter 图标（传递 `null` 将删除图标） | ReactNode | &lt;EnterOutlined /&gt; |
| icon | 自定义编辑图标 | ReactNode | &lt;EditOutlined /&gt; |
| maxLength | 编辑中文本域最大长度 | number | - |
| tooltip | 自定义提示文本，为 false 时关闭 | ReactNode | `编辑` |
| text | 显式地指定编辑文案，为空时将隐式地使用 children | string | - |
| triggerType | 编辑模式触发器类型：图标、文本或者两者都设置 | Array&lt;`icon`\|`text`&gt; | \[`icon`] |
| tabIndex | 自定义编辑按钮的 tabIndex | number | 0 |
| onCancel | 按 ESC 退出编辑状态时触发 | () =&gt; void | - |
| onChange | 文本域编辑时触发 | (value: string) =&gt; void | - |
| onEnd | 按 ENTER 结束编辑状态时触发 | () =&gt; void | - |
| onStart | 进入编辑中状态时触发 | () =&gt; void | - |

### ellipsis

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| expandable | 是否可展开 | boolean \| 'collapsible' | - |
| rows | 最多显示的行数 | number | - |
| suffix | 自定义省略内容后缀 | string | - |
| symbol | 自定义展开描述文案 | ReactNode \| ((expanded: boolean) =&gt; ReactNode) | `展开` `收起` |
| tooltip | 省略时，展示提示信息 | ReactNode \| [TooltipProps](/components/tooltip-cn/#api) | - |
| defaultExpanded | 默认展开或收起 | boolean | - |
| expanded | 展开或收起 | boolean | - |
| onEllipsis | 触发省略时的回调 | (ellipsis: boolean) =&gt; void | - |
| onExpand | 点击展开或收起时的回调 | (event: MouseEvent, info: &#123; expanded: boolean &#125;) =&gt; void | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.tsx" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="EditableText" />

查看 [定制主题](/docs/react/customize-theme) 了解如何使用主题变量。
