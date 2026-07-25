---
category: Components
group: 数据展示
title: Popover
subtitle: 气泡卡片
description: 点击/鼠标移入元素，弹出气泡式的卡片浮层。
---

## 何时使用 {#when-to-use}

当目标元素有进一步的描述和相关操作时，可以收纳到卡片中，根据用户的操作行为进行展现。

和 `Tooltip` 的区别是，用户可以对浮层上的元素进行操作，因此它可以承载更复杂的内容，比如链接或按钮等。

## 代码演示 {#examples}


<demo src="./demo/basic.tsx">基本</demo>
<demo src="./demo/triggerType.tsx">三种触发方式</demo>
<demo src="./demo/placement.tsx">位置</demo>
<demo src="./demo/arrow.tsx">箭头展示</demo>
<demo src="./demo/arrow-point-at-center.tsx" debug>Arrow.pointAtCenter</demo>
<demo src="./demo/shift.tsx" iframe="300">贴边偏移</demo>
<demo src="./demo/control.tsx">从浮层内关闭</demo>
<demo src="./demo/hover-with-click.tsx">悬停点击弹出窗口</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">自定义语义结构的样式和类</demo>
<demo src="./demo/render-panel.tsx" debug>_InternalPanelDoNotUseOrYouWillBeFired</demo>
<demo src="./demo/wireframe.tsx" debug>线框风格</demo>
<demo src="./demo/component-token.tsx" debug>组件 Token</demo>

## API

通用属性参考：[通用属性](/docs/react/common-props)

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn#component-config) |
| --- | --- | --- | --- | --- | --- |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - |  | 5.23.0 |
| content | 卡片内容 | ReactNode \| () => ReactNode | - |  | × |
| title | 卡片标题 | ReactNode \| () => ReactNode | - |  | × |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 5.23.0 |

<!-- 共同的 API -->

<embed src="../tooltip/shared/sharedProps.zh-CN.md"></embed>

## 注意

请确保 `Popover` 的子元素能接受 `onMouseEnter`、`onMouseLeave`、`onFocus`、`onClick` 事件。

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Popover"></ComponentTokenTable>

## FAQ

<embed src="../tooltip/shared/sharedFAQ.zh-CN.md"></embed>

更多问题，请参考 [Tooltip FAQ](/components/tooltip-cn#faq)。
