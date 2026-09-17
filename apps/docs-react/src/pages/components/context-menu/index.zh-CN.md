---
category: Components
group: 导航
title: ContextMenu
subtitle: 右键菜单
description: 在目标区域右键弹出的命令菜单。
---

## 何时使用 {#when-to-use}

在页面区域或元素上通过鼠标右键弹出一组命令操作。弹出位置会跟随右键点击坐标。

- 用于收罗一组与当前区域相关的命令操作。
- 与 [Dropdown](/components/dropdown-cn) 的差异：触发方式固定为右键，无需配置 `trigger`。
- Select 用于选择，而 ContextMenu 是命令集合。

## 代码演示 {#examples}

<demo src="./demo/basic.tsx">基本</demo>
<demo src="./demo/extra.tsx">额外节点</demo>
<demo src="./demo/sub-menu.tsx">多级菜单</demo>
<demo src="./demo/event.tsx">触发事件</demo>
<demo src="./demo/custom.tsx">扩展菜单</demo>
<demo src="./demo/overlay-open.tsx">菜单隐藏方式</demo>
<demo src="./demo/style-class.tsx">自定义语义结构的样式和类</demo>

## API

通用属性参考：[通用属性](/docs/react/common-props)

`ContextMenu` 的参数与 [Dropdown](/components/dropdown-cn) 对齐，但不包含 `trigger`（始终为右键触发）。

### ContextMenu

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn#component-config) |
| --- | --- | --- | --- | --- | --- |
| arrow | 下拉框箭头是否显示 | boolean \| { pointAtCenter: boolean } | false |  | × |
| autoAdjustOverflow | 下拉框被遮挡时自动调整位置 | boolean | true |  | × |
| classNames | 用于自定义 ContextMenu 组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - |  | dropdown |
| disabled | 菜单是否禁用 | boolean | - |  | × |
| destroyOnHidden | 关闭后是否销毁 ContextMenu | boolean | false |  | × |
| popupRender | 自定义弹出框内容 | (menus: ReactNode) => ReactNode | - |  | × |
| getPopupContainer | 菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。 | (triggerNode: HTMLElement) => HTMLElement | () => document.body |  | × |
| menu | 菜单配置项 | [MenuProps](/components/menu-cn#api) | - |  | × |
| placement | 菜单弹出位置：`top` `topLeft` `topRight` `bottom` `bottomLeft` `bottomRight` `left` `leftTop` `leftBottom` `right` `rightTop` `rightBottom` | string | `bottomLeft` |  | × |
| styles | 用于自定义 ContextMenu 组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom) , CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom) , CSSProperties> | - |  | dropdown |
| open | 菜单是否显示 | boolean | - |  | × |
| onOpenChange | 菜单显示状态改变时调用，点击菜单按钮导致的消失不会触发 | (open: boolean, info: { source: 'trigger' \| 'menu' }) => void | - |  | × |

## 注意

请确保 `ContextMenu` 的子元素能接受 `onContextMenu` 事件。弹出菜单位置会跟随右键点击位置。

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## 主题变量（Design Token）{#design-token}

样式复用 Dropdown，主题变量与 [Dropdown](/components/dropdown-cn#design-token) 相同。

<ComponentTokenTable component="Dropdown"></ComponentTokenTable>
